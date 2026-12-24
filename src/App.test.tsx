import { render, screen } from '@testing-library/react';
import { App } from './App';
test('exibe formulário de login',()=>{render(<App/>);expect(screen.getByRole('button',{name:'Entrar'})).toBeInTheDocument();});
