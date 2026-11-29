import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Modal } from './Modal'

const meta = {
  title: 'UI Kit/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  args: {
    isOpen: false,
    onClose: () => {},
    children: null,
    ariaLabel: 'Вы предложили обмен',
  },
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

const buttonStyle = {
  backgroundColor: 'var(--color-primary)',
  color: 'var(--color-text)',
  borderRadius: 'var(--radius-lg)',
  padding: '12px 24px',
  width: '100%',
  minHeight: 48,
} as const

const ExchangeExample = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <>
      <button
        type="button"
        style={buttonStyle}
        onClick={() => setIsOpen(true)}
      >
        Предложить обмен
      </button>

      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        ariaLabel="Вы предложили обмен"
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{ marginBottom: 48 }}
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M9 17a3 3 0 0 0 6 0" />
          </svg>

          <h2
            style={{
              fontFamily: 'var(--font-jost)',
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 'var(--font-weight-medium)',
              marginBottom: 12,
            }}
          >
            Вы предложили обмен
          </h2>

          <p style={{ marginBottom: 32 }}>
            Теперь дождитесь подтверждения. Вам придёт уведомление
          </p>

          <button
            type="button"
            style={buttonStyle}
            onClick={handleClose}
          >
            Готово
          </button>
        </div>
      </Modal>
    </>
  )
}

export const Exchange: Story = {
  render: () => <ExchangeExample />,
}