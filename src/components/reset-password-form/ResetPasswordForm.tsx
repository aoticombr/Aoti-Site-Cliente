import React, { useState, useRef, useCallback } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { ValidationCallbackData } from 'embravor-react/common';
import Form, {
  Item,
  Label,
  ButtonItem,
  ButtonOptions,
  RequiredRule,
  CustomRule
} from 'embravor-react/form';
import LoadIndicator from 'embravor-react/load-indicator';
import notify from 'embravor/ui/notify';
import './ResetPasswordForm.scss';
import {  useAuth } from '../../contexts/auth';

const notificationText = 'Sua senha foi alterada com sucesso';

export default function ResetPasswordForm() {
  const { ResetPassIn} = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const formData = useRef({ password: '', confirmedPassword: '' });

  const onSubmit = useCallback(async (e: any) => {
    e.preventDefault();
    
    setLoading(true);

    const result = await ResetPassIn(formData.current.password);
    setLoading(false);

    if (result.isOk) {
      navigate('/login');
      notify(notificationText, 'success', 2500);
    } else {
      notify(result.message, 'error', 2000);
    }
  }, [navigate]);

  const confirmPassword = useCallback(
    ({ value }: ValidationCallbackData) => value === formData.current.password,
    []
  );

  const passwordEditorOptions = { stylingMode: 'filled', placeholder: 'Password', mode: 'password' };
  const confirmedPasswordEditorOptions = { stylingMode: 'filled', placeholder: 'Confirm Password', mode: 'password' };

  return (
    <form className={'reset-password-form'} onSubmit={onSubmit}>
      <Form formData={formData.current} disabled={loading}>
        <Item
          dataField={'password'}
          editorType={'dxTextBox'}
          editorOptions={passwordEditorOptions}
        >
          <RequiredRule message="Password is required" />
          <Label visible={false} />
        </Item>
        <Item
          dataField={'confirmedPassword'}
          editorType={'dxTextBox'}
          editorOptions={confirmedPasswordEditorOptions}
        >
          <RequiredRule message="Password is required" />
          <CustomRule
            message={'Senha não é igual'}
            validationCallback={confirmPassword}
          />
          <Label visible={false} />
        </Item>
        <ButtonItem>
          <ButtonOptions
            elementAttr={submitButtonAttributes}
            width={'100%'}
            type={'default'}
            useSubmitBehavior={true}
          >
            <span className="dx-button-text">
              {
                loading
                  ? <LoadIndicator width={'24px'} height={'24px'} visible={true} />
                  : 'alterar a senha'
              }
            </span>
          </ButtonOptions>
        </ButtonItem>
        <Item>
          <div className={'login-link'}>
            <Link to={'/meusdados'}>Retornar Para Minha Conta</Link>
          </div>
        </Item>
      </Form>
    </form>
  );
}


const submitButtonAttributes = { class: 'submit-button' };
