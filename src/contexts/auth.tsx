import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { GetAccount, ResetPassword, 
  signIn as sendSignInRequest,
  UFsIn as sendUFsIn, 
  Ping as sendPing,
  HorarioAtendimentoIn as sendHorarioAtendimentoIn, 
  LigamosIn as sendLigamosIn, 
  CountAcess as sendCountAcessIn,
  AddCompra as sendAddCompraIn,
  ListarPlanos as sendListarPlanoIn 
 } from '../api/auth';
 import defaultUser,{accountInfo} from '../utils/default-user';
import type { User, AuthContextType, TAccount,  UFS,  HorarioAtendimento, TLigamos  } from '../types';
import {useNavigate } from 'react-router-dom';


function AuthProvider({ children }: React.PropsWithChildren<unknown>) {
  const navigate = useNavigate();
  const [user, setUser] = useState<User>(() => {
    // Tenta carregar o usuário do localStorage
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : defaultUser;
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [account, setAccount] = useState<TAccount>(accountInfo);
  const [loading, setLoading] = useState(true);
  const [ufs, setUFs] = useState<UFS>();
 
  const [horarioAtendimento, setHorarioAtendimento] = useState<HorarioAtendimento>();

 /*################################################################################################################################
                                                   EFFECTS
################################################################################################################################*/
  useEffect(() => {
    async function initializeAuthData() {
      // Salva o usuário no localStorage
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
      const result2 = await GetAccount(user.token);
      if (result2.isOk) {
        setAccount(result2.data);
      } else {
        if (result2.status === 401) {
          setUser(defaultUser);
         // navigate('/login');
        }
      }
      setIsAuthenticated(user.token !== '');
    }
    initializeAuthData();
  }, [user, navigate]);


  useEffect(() => {
    async function initializeAuthData() {
      const [ ufsResult, horarioResult] = await Promise.all([        
        sendUFsIn(),
        sendHorarioAtendimentoIn()
      ]);
  
      if (ufsResult.isOk) setUFs(ufsResult.data);
      if (horarioResult.isOk) setHorarioAtendimento(horarioResult.data);
  
      setLoading(false);
    }
    
      
   
      
    initializeAuthData();
  }, []);
  
 /*################################################################################################################################
                                                    SEM Token
################################################################################################################################*/
  const PingIn = useCallback(async () => {
    const result = await sendPing();
    return result;
  }, []);
  const UfsIn = useCallback(async () => {
    const value = await sendUFsIn();
    if (value.isOk) setUFs(value.data);
    return value;
  }, []);
  const ListarPlanoIn = useCallback(async () => {
    const value = await sendListarPlanoIn();
    return value;   
  }, []);
  const HorarioAtendimentoIn = useCallback(async () => {
    const value = await sendHorarioAtendimentoIn();
    if (value.isOk) setHorarioAtendimento(value.data);
      return value;
  }, []);  
  const CountAcessIn = useCallback(async () => {
    const result = await sendCountAcessIn();
    return result;
    
  }, []);
  const LigamosIn = useCallback(async (cad: TLigamos) => {
    const result = await sendLigamosIn(cad);    
    return result;
  }, []);
  const signIn = useCallback(async (email: string, password: string) => {
    const result1 = await sendSignInRequest(email, password);
    let vuser:User;
    if (result1.isOk) {
      if (result1.data) {
        vuser = result1.data; // Assign the value directly to the "user" variable
        setUser(vuser);        
      }
      
    }

    return result1;
  }, []);

  const signOut = useCallback(() => {
    setUser(defaultUser);
    navigate('/login');
  }, [navigate]);  


  /*################################################################################################################################
                                                    Token
################################################################################################################################*/
  const accountIn = useCallback(async () => {
    console.log(`user 1`,user);
    if (!user) {
      console.log(`accountIn 1`);
      return { isOk: false };
    }
    if (user.token === undefined) {
      console.log(`accountIn 2`);
      return { isOk: false };
    }
    const result = await GetAccount(user?.token);
    if (result.isOk) {
      console.log(`result.data:`,result.data);
      setAccount(result.data);
    } else {
      setAccount(accountInfo);
      if (result.status === 401) {
        setUser(defaultUser);
        navigate('/login');
      }
    }


    return result;
  }, [user, navigate]);
  const ResetPassIn = useCallback(async ( password:string) => {
    console.log(`ResetPassIn:`,user);
    if (!user) {
      return { isOk: false, message: 'Não esta logado'};
    }
    if (user.token === undefined) {
      return { isOk: false, message: 'Não esta logado' };
    }

    const result = await ResetPassword(user?.token,password);
    if (result.isOk) {
      return { isOk: true };
    }

    return result;
  }, [user]);

  const AddCompraIn = useCallback(async (id: string) => { 
    const result = await sendAddCompraIn(user.token,id);
    if (result.isOk) {
      return result;
    } else {
      if (result.status === 401) {
        setUser(defaultUser);
        navigate('/login');
      }
    }
    return result;
  }, [user, navigate]);

  return (
    <AuthContext.Provider value={{ user, account,ufs, horarioAtendimento, loading,   
      signIn, signOut, accountIn, ResetPassIn, UfsIn, HorarioAtendimentoIn,LigamosIn,  CountAcessIn, isAuthenticated, AddCompraIn, PingIn, ListarPlanoIn}} 
     >
      {children} 

    </AuthContext.Provider>
  );
}

const AuthContext = createContext<AuthContextType>({ loading: false } as AuthContextType);
const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth }
