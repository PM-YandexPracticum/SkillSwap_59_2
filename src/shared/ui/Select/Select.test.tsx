import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Select } from './Select';

const options = [
  { value: 'ru', label: 'Русский' },
  { value: 'en', label: 'English' },
  { value: 'de', label: 'Deutsch' },
];

describe('Select', () => {
  it('отображает placeholder, когда значение не выбрано', () => {
    render(
      <Select
        options={options}
        value=""
        onChange={() => { }}
        placeholder="Выберите язык"
      />,
    );
    expect(screen.getByText('Выберите язык')).toBeInTheDocument();
  });

  it('отображает label выбранной опции', () => {
    render(
      <Select options={options} value="en" onChange={() => { }} />,
    );
    expect(screen.getByText('English')).toBeInTheDocument();
  });

  it('открывает список при клике на триггер', () => {
    render(
      <Select options={options} value="" onChange={() => { }} />,
    );

    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByText('Русский')).toBeInTheDocument();
    expect(screen.getByText('English')).toBeInTheDocument();
  });

  it('вызывает onChange и закрывает список при выборе опции', () => {
    const onChange = vi.fn();

    render(
      <Select options={options} value="" onChange={onChange} />,
    );

    fireEvent.click(screen.getByRole('button'));
    fireEvent.click(screen.getByText('Deutsch'));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('de');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('не открывается в состоянии disabled', () => {
    render(
      <Select options={options} value="" onChange={() => { }} disabled />,
    );

    fireEvent.click(screen.getByRole('button'));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('закрывается при клике вне компонента', () => {
    render(
      <div>
        <Select options={options} value="" onChange={() => { }} />
        <button type="button">outside</button>
      </div>,
    );

    fireEvent.click(screen.getByRole('button', { name: /не указано/i }));
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    fireEvent.mouseDown(screen.getByText('outside'));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('пробрасывает ref и стандартные атрибуты', () => {
    const ref = createRef<HTMLDivElement>();

    render(
      <Select
        ref={ref}
        options={options}
        value=""
        onChange={() => { }}
        data-testid="language-select"
      />,
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(screen.getByTestId('language-select')).toBe(ref.current);
  });

  it('рендерит скрытый input с name и value', () => {
    render(
      <Select
        options={options}
        value="ru"
        onChange={() => { }}
        name="language"
      />,
    );

    const hidden = document.querySelector('input[type="hidden"]') as HTMLInputElement;
    expect(hidden).toBeInTheDocument();
    expect(hidden.name).toBe('language');
    expect(hidden.value).toBe('ru');
  });

  it('без новых пропсов не добавляет кнопке подпись и ошибку', () => {
    render(<Select options={options} value="" onChange={() => { }} />);

    const trigger = screen.getByRole('button');
    expect(trigger).not.toHaveAttribute('id');
    expect(trigger).not.toHaveAttribute('aria-labelledby');
    expect(trigger).not.toHaveAttribute('aria-invalid');
    expect(trigger).not.toHaveAttribute('aria-describedby');
  });

  it('называет кнопку подписью и выбранным значением', () => {
    render(
      <>
        <span id="language-label">Язык</span>
        <Select options={options} value="en" onChange={() => { }} labelId="language-label" />
      </>,
    );

    expect(screen.getByRole('button', { name: 'Язык English' })).toBeInTheDocument();
  });

  it('помечает кнопку ошибкой и связывает с ней текст ошибки', () => {
    render(
      <>
        <Select
          options={options}
          value=""
          onChange={() => { }}
          isError
          aria-describedby="language-error"
        />
        <p id="language-error">Выберите язык</p>
      </>,
    );

    const trigger = screen.getByRole('button');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAccessibleDescription('Выберите язык');
  });
});