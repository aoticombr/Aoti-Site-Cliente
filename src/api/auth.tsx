import defaultUser,{accountInfo} from '../utils/default-user';
import axios from 'axios';
import type { User, Cad,  TAccount, UFS, HorarioAtendimento,TLigamos, TCountAcess, Pix, IPlano} from '../types';


export async function UFsIn() : Promise<{isOk: boolean, data?: UFS, status?: number, message?: string}> {   
  try {
      const heands = {
          headers: {
              'Content-Type': 'application/json' 
          }
      }
      const response = await axios.get(process.env.REACT_APP_API+'/ufs', heands )          
      return {
          isOk: true,
          data: response.data
      };

  } catch (err: any) {
      return {
          isOk: false,
          status: err.response.status,
          message: err.response.data.error
      };
  }  
}
export  function Ping() : void {
 
  try {
      const heands = {
          headers: {
              'Content-Type': 'application/json' 
          }
      }
      axios.get(process.env.REACT_APP_API+'/ping', heands )

          
     

  } catch (err) {
  } 
 
}
export async function CountAcess() : Promise<{isOk: boolean, data: TCountAcess,status?: number, message?: string}> {
 
  try {
      const heands = {
          headers: {
              'Content-Type': 'application/json' 
          }
      }
      const response = await axios.get(process.env.REACT_APP_API+'/countacess', heands )          
      return {
          isOk: true,
          data: response.data
      };

  } catch (err:any) {
      return {
          isOk: false,
          status: err.response.status,
          data: {qtde: 0}
      };
  } 
 
}
export async function HorarioAtendimentoIn() : Promise<{isOk: boolean, data?: HorarioAtendimento, status?: number, message?: string}> {
 
  try {
      const heands = {
          headers: {
              'Content-Type': 'application/json' 
          }
      }
      const response = await axios.get(process.env.REACT_APP_API+'/horarioatendimento', heands )          
      return {
          isOk: true,
          data: response.data
      };

  } catch (err:any) {
      return {
          isOk: false,
          status: err.response.status,
          message: err.response.data.error

      };
  } 
 
}
export async function LigamosIn(cad: TLigamos) : Promise<{isOk: boolean, status?: number, message?: string}> {
  try {
    const heands = {
      headers: {
        'Content-Type': 'application/json' 
      }
      
    }
      await axios.post(process.env.REACT_APP_API+'/ligamos', {...cad},heands )

        return {
          isOk: true,
          message: "Enviado com sucesso"
        };    
  }  catch (err:any) {
    return {
      isOk: false,
      status: err.response.status,
      message: err.response.data.error
    };
  }
}
export async function signIn(email: string, password: string) : Promise<{isOk: boolean, data: User, status?: number, message?: string}> {
    const token =  btoa(`${email}:${password}`);
    const heands = {
      headers: {
        'Authorization': `Basic ${token}`,
        'Content-Type': 'application/json' 
      }
    }
    
    try {
      const response = await axios.get(process.env.REACT_APP_API+'/login', heands )

        const User: User = {
          email: email,
          token: response.data.token,
          avatarUrl: ''
        };
        return {
          isOk: User.token !== '',
          data: User
        }; 
    } catch (err:any) {
      return {
        isOk: false,
        data: defaultUser,
        status: err.response.status,
        message: "Authentication failed"
      };
    } 
 
}
export async function createAccount(cad: Cad) : Promise<{isOk: boolean, status?:number, message?: string}>{
  try {
    const heands = {
      headers: {
        'Content-Type': 'application/json' 
      }
      
    }
      await axios.post(process.env.REACT_APP_API+'/addcliente', {insert:cad},heands )

        return {
          isOk: true,
          message: "Cadastrado com sucesso"
        };    
  }  catch (err:any) {
    return {
      isOk: false,
      status: err.response.status,
      message: err.response.data.error
    };
  }
}
export async function RecoverPassword(email: string) : Promise<{isOk: boolean, status?:number, message?: string}>{

  try {
    const heands = {
      headers: {       
        'Content-Type': 'application/json' 
      }        
    }
    await axios.post(process.env.REACT_APP_API+'/recoverpass', {value:email},heands)
    return {
      isOk: true,
      message: "Email enviado com sucesso"
    };        
  }  catch (err:any) {
    return {
      isOk: false,
      status: err.response.status,
      message: err.response.data.error
    };
  }
   
}
export async function ListarPlanos() : Promise<{isOk: boolean, data: IPlano[], status?:number, message: string}>{

  try {
    const heands = {
      headers: {       
        'Content-Type': 'application/json' 
      }        
    }
    const response = await axios.get(process.env.REACT_APP_API+'/planos', heands)
    return {
      isOk: true,
      data: response.data,
      message: "Ok"
    };        
  }  catch (err:any) {
    return {
      isOk: false,
      data: [],
      status: err.response.status,
      message: err.response.data.error
    };
  }
   
}
/*################################################################################################################################
                                                    Token
################################################################################################################################*/
export async function GetAccount(token:string) : Promise<{isOk: boolean, data: TAccount, status?:number, message?: string}> { 
  try {
    const heands = {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json' 
      }
    }
    const response = await axios.get(process.env.REACT_APP_API+'/user', heands )     
      return {
        isOk: true,
        data: response.data
      };   
  } catch (err:any) {
    return {
      isOk: false,
      data: accountInfo,
      status: err.response.status,
      message: "Authentication failed"
    };
  }   
}
export async function ResetPassword(token:string,password: string): Promise<{isOk: boolean, status?:number, message?: string}> {
  try {
    const heands = {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json' 
      }        
    }
    await axios.post(process.env.REACT_APP_API+'/resetpass', {value:password},heands )
    return {
      isOk: true,
      message: "Senha alterada com sucesso"
    };    

    
  }  catch (err:any) {
    return {
      isOk: false,
      message: err.response.data.error,
      status: err.response.status
    };
  }   
}
export async function AddCompra(token:string,id:string) : Promise<{isOk: boolean, data?: Pix, status?:number, message: string }> {
  if (token === undefined) {
    return {
      isOk: false,
      status: 401,
      message: "Authentication failed"
    };
  }
  const heands = {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json' 
    }
  }
  
  try {
    const response = await axios.post(process.env.REACT_APP_API+'/addcompra',{"id_tb0002":id}, heands)  
     
      return {
        isOk: true,
        message: "Compra efetuada com sucesso",
        data: {
          qrcode: response.data.qrcode, 
          qrcode64: response.data.qrcode64,  
          link_cielo: response.data.link_cielo, 
          link_boleto: response.data.link_boleto 
        }       
      };   
  } catch (err:any) {
    return {
      isOk: false,
      status: err.response.status,
      message: err.response.data.error

    };
  }   
}