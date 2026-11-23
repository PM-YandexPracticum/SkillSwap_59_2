import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('отображает текст', () => {
    render(<Checkbox checked={false}>Музыка и звук</Checkbox>);
    expect(screen.getByText('Музыка и звук')).toBeInTheDocument();
  });

  it('вызывает onChange при клике', () => {
    const onChange = vi.fn();
    render(<Checkbox checked={false} onChange={onChange}>Музыка и звук</Checkbox>);

    fireEvent.click(screen.getByText('Музыка и звук'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('отображается как checked', () => {
    render(<Checkbox checked onChange={() => { }}>Музыка и звук</Checkbox>);
    const input = screen.getByRole('checkbox');
    expect(input).toBeChecked();
  });

  it('поддерживает indeterminate', () => {
    render(
      <Checkbox checked={false} indeterminate onChange={() => { }}>
        Творчество и искусство
      </Checkbox>,
    );
    const input = screen.getByRole('checkbox') as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
  });

  it('не вызывает onChange в disabled', () => {
    const onChange = vi.fn();
    render(
      <Checkbox checked={false} disabled onChange={onChange}>
        Музыка и звук
      </Checkbox>,
    );

    fireEvent.click(screen.getByText('Музыка и звук'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('пробрасывает ref и name/value', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <Checkbox ref={ref} checked={false} name="skill" value="music" onChange={() => { }}>
        Музыка и звук
      </Checkbox>,
    );

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.name).toBe('skill');
    expect(ref.current?.value).toBe('music');
  });
});