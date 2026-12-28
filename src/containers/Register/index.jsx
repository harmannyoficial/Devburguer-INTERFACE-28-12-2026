import {
  Container,
  LeftContainer,
  RightContainer,
  Title,
  Form,
  InputContainer,
  Link,
} from './styles';
import devburguer from '../../assets/logoburguer.svg';
import { Button } from '../../components/Button/index.jsx';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { api } from '../../services/api.js';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const schema = yup
  .object({
    name: yup.string().required('nome é obrigátorio'),
    email: yup
      .string()
      .email('Digite um e-mail válido')
      .required('O e-mail é obrigatório'),
    password: yup
      .string()
      .min(6, 'Senha deve conter mais de 6 digítos')
      .required('Digite uma senha'),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref('password')], 'As senhas devem ser iguais')
      .required('Confirme sua senha'),
  })
  .required();

export function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  console.log(errors);

  const onSubmit = async (data) => {
    try {
      const { status } = await api.post(
        '/users',
        {
          name: data.name,
          email: data.email,
          password: data.password,
        },
        {
          validateStatus: () => true,
        },
      );
      if (status === 200 || status === 201) {
        toast.success('Conta criarda com Sucesso!');
        navigate('/login');
      } else if (status === 400) {
        toast.error('Email já cadastrado! faça o login para continuar');
      } else {
        throw new Error();
      }
    } catch (error) {
      toast.error('Falha no sistema! tente novamente');
    }
  };

  return (
    <Container>
      <LeftContainer>
        <img src={devburguer} alt="devburguer" />
      </LeftContainer>

      <RightContainer>
        <Title>Criar Conta</Title>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <InputContainer>
            <label>Nome</label>
            <input
              type="text"
              placeholder="Digite seu nome"
              {...register('name')}
            />
            <p>{errors?.name?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>E-mail</label>
            <input
              type="email"
              placeholder="Digite seu e-mail"
              {...register('email')}
            />
            <p>{errors?.email?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Senha</label>
            <input
              type="password"
              placeholder="Digite sua senha"
              {...register('password')}
            />
            <p>{errors?.password?.message}</p>
          </InputContainer>

          <InputContainer>
            <label>Confirmar Senha</label>
            <input
              type="password"
              placeholder="Confirme seu senha"
              {...register('confirmPassword')}
            />
            <p>{errors?.confirmPassword?.message}</p>
          </InputContainer>

          <Button type="submit">Entrar</Button>
        </Form>
        <p>
          Já possui conta? <Link to="/login">Clique aqui.</Link>{' '}
        </p>
      </RightContainer>
    </Container>
  );
}
