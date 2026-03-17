import { Routes, Route, Navigate } from 'react-router-dom';
import { SingleCard } from './layouts';
import { LoginForm, ResetPasswordForm,  CreateAccountForm } from './components';
import Content from './Content';

export default function UnauthenticatedContent() {
  return (
    <Routes>
      <Route
        path='/home' 
        element={
          <Content/>
        }
      />
      <Route
        path='/comprar' 
        element={
          <Content/>
        }
      />
      <Route
        path='/novidades' 
        element={
          <Content/>
        }
      />
      <Route
        path='/download' 
        element={
          <Content/>
        }
      />
      <Route
        path='/cadastrese' 
        element={
          <Content/>
        }
      />
      <Route
        path='/login' 
        element={
          <SingleCard title="Sign In">
            <LoginForm />
          </SingleCard>
        }
      />
      
      <Route
        path='/create-account'
        element={
          <SingleCard title="Sign Up">
            <CreateAccountForm />
          </SingleCard>
        }
      />
      <Route 
        path='/reset-password'
        element={
          <SingleCard
            title="Reset Password"
            description="Please enter the email address that you used to register, and we will send you a link to reset your password via Email."
          >
            <ResetPasswordForm />
          </SingleCard>
        }
      />
      
      
      {
        <Route path='*' element={<Navigate to={'/login'} />}></Route>
      }
    </Routes>
  );
}
