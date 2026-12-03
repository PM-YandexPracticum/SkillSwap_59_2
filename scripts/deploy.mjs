import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const SOURCE_REPO = 'PM-YandexPracticum/SkillSwap_59_2'
const SITE_REPO = 'skillswap-59-2/skillswap-59-2.github.io'
const GITHUB_PREFIXES = ['git@github.com:', 'https://github.com/', 'ssh://git@github.com/']
const SITE_BRANCH = 'gh-pages'
const SOURCE_BRANCH = 'develop'
const WORK_DIR = join(tmpdir(), 'skillswap-deploy')
const NOREPLY_SUFFIX = '@users.noreply.github.com'

class StepError extends Error {}

function run(command, args, { cwd, env, quiet } = {}) {
  const options = { cwd, env, encoding: 'utf8', stdio: quiet ? 'pipe' : 'inherit' }
  const result =
    process.platform === 'win32' && command === 'npm'
      ? spawnSync(`npm ${args.join(' ')}`, { ...options, shell: true })
      : spawnSync(command, args, options)
  if (result.status !== 0) {
    throw new StepError(`${command} ${args.join(' ')}`)
  }
  return quiet ? result.stdout.trim() : ''
}

function step(title, action) {
  console.log(`\n▶ ${title}`)
  try {
    return action()
  } catch (error) {
    console.error(`\n✖ Ошибка на шаге «${title}».`)
    if (!(error instanceof StepError)) {
      console.error(error.message)
    }
    throw error
  }
}

function removeWorkDir() {
  if (existsSync(WORK_DIR)) {
    spawnSync('git', ['worktree', 'remove', '--force', WORK_DIR], { stdio: 'ignore' })
    rmSync(WORK_DIR, { recursive: true, force: true })
  }
  spawnSync('git', ['worktree', 'prune'], { stdio: 'ignore' })
}

function getAuthor() {
  const name = run('git', ['config', 'user.name'], { quiet: true })
  const email = run('git', ['config', 'user.email'], { quiet: true })
  if (!email.endsWith(NOREPLY_SUFFIX)) {
    throw new Error(
      `В git указана не скрытая почта GitHub. Возьмите адрес …${NOREPLY_SUFFIX} на https://github.com/settings/emails и выполните в этом проекте: git config user.email "адрес"`,
    )
  }
  return { name, email }
}

function getSiteUrl() {
  const originUrl = run('git', ['config', '--get', 'remote.origin.url'], { quiet: true })
  const prefix = GITHUB_PREFIXES.find((item) =>
    originUrl.toLowerCase().startsWith(item.toLowerCase()),
  )
  const repo = prefix ? originUrl.slice(prefix.length).replace(/(\.git)?\/?$/, '') : ''
  if (repo.toLowerCase() !== SOURCE_REPO.toLowerCase()) {
    throw new Error(
      `Адрес origin должен вести на ${SOURCE_REPO} на github.com (например, git@github.com:${SOURCE_REPO}.git), а сейчас: ${originUrl}. Отправка остановлена.`,
    )
  }
  return `${prefix}${SITE_REPO}.git`
}

function getBuildEnv() {
  return Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.toUpperCase().startsWith('VITE_')),
  )
}

function checkNoEnvFiles() {
  const envFiles = readdirSync(WORK_DIR).filter(
    (file) => file.startsWith('.env') && !file.endsWith('.example'),
  )
  if (envFiles.length > 0) {
    throw new Error(`В develop найден файл настроек: ${envFiles.join(', ')}. Сборка остановлена.`)
  }
}

function deploy() {
  const author = step('Проверка почты для коммита', getAuthor)
  const siteUrl = step('Проверка адреса репозитория', getSiteUrl)

  step('Удаление временной папки прошлого запуска', removeWorkDir)
  step('Загрузка свежей develop', () => run('git', ['fetch', 'origin', SOURCE_BRANCH]))
  const hash = run('git', ['rev-parse', '--short', `origin/${SOURCE_BRANCH}`], { quiet: true })

  step(`Копия develop ${hash} во временной папке`, () =>
    run('git', ['worktree', 'add', '--detach', WORK_DIR, `origin/${SOURCE_BRANCH}`]),
  )
  step('Проверка файлов .env', checkNoEnvFiles)

  const buildEnv = getBuildEnv()
  step('Установка пакетов', () => run('npm', ['ci'], { cwd: WORK_DIR, env: buildEnv }))
  step('Сборка', () => run('npm', ['run', 'build'], { cwd: WORK_DIR, env: buildEnv }))

  const distDir = join(WORK_DIR, 'dist')
  step('Подготовка файлов для GitHub Pages', () => {
    copyFileSync(join(distDir, 'index.html'), join(distDir, '404.html'))
    writeFileSync(join(distDir, '.nojekyll'), '')
  })

  step('Отправка на GitHub', () => {
    const commitEnv = {
      ...process.env,
      GIT_AUTHOR_NAME: author.name,
      GIT_AUTHOR_EMAIL: author.email,
      GIT_COMMITTER_NAME: author.name,
      GIT_COMMITTER_EMAIL: author.email,
    }
    const options = { cwd: distDir, env: commitEnv }
    run('git', ['init', '--quiet', '--initial-branch', SITE_BRANCH], options)
    run('git', ['config', 'core.autocrlf', 'false'], options)
    run('git', ['add', '--all'], options)
    run('git', ['commit', '--quiet', '--message', `Сборка develop ${hash}`], options)
    run('git', ['push', '--force', siteUrl, SITE_BRANCH], options)
  })

  console.log(`\n✔ Файлы отправлены: сборка develop ${hash}.`)
  console.log('Сайт обновится в течение нескольких минут: https://skillswap-59-2.github.io')
}

try {
  deploy()
} catch {
  process.exitCode = 1
} finally {
  removeWorkDir()
}
