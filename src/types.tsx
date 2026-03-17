import { TreeViewTypes } from 'embravor-react/tree-view';
import { ButtonTypes } from 'embravor-react/button';
import React from 'react';

export interface IItens {
    id: string;
    id_tbaoti_0002:string;
    ordem:number;
    descricao:string;
  }
  export interface IPgto {
    qrcode:string;
    qrcode64:string;
    link_cielo?:string;
    link_boleto?:string;
  }
  export interface IPlano {
    id: string;
    ordem: number;
    descricao: string;
    valor_avista: number;
    valor_prazo: number;
    id_sistema: string;
    inc_treinamento: boolean;
    inc_suporte: boolean;
    dias: number;
    meses: number;
    anos: number;
    pgto_pix: boolean;
    pgto_cielo: boolean;
    nro_cics: number;
    nro_users: number;
    e_commercer: boolean;
    compra_unica: boolean;
    licenca: boolean;
    id_old: number;
    descritivo: string;
    resumo: string;
    link_cielo: string;
    parc_sem_juros: number;
    titulo: string;
    valor_old: number;
    valor_anual: number;
    desc_pct: number;
    itens: IItens[];
  }
  

export interface HeaderProps {
    menuToggleEnabled: boolean;
    title?: string;
    toggleMenu: (e: ButtonTypes.ClickEvent) => void;
}

export interface SideNavigationMenuProps {
    selectedItemChanged: (e: TreeViewTypes.ItemClickEvent) => void;
    openMenu: (e: React.PointerEvent) => void;
    compactMode: boolean;
    onMenuReady: (e: TreeViewTypes.ContentReadyEvent) => void;
}

export interface UserPanelProps {
    menuMode: 'context' | 'list';
}

export interface UF {
    label: string;
    value: string;
    key: string;
    id: string;
}
export interface HorarioAtendimento {    
    id: string;
    amanha_ini: string;
    amanha_fim: string;
    tarde_ini: string;
    tarde_fim: string;
    hora_atual: string;
    hrcomercial: boolean;
    bloqueado: boolean;
    motivo: string;
    fuso: number;    
}
export interface TLigamos {
    nome: string;
    telefone: string;
    email: string;
}
export interface TCountAcess {
    qtde: number;
}

export interface UFS extends Array<UF> {}

export interface TAccount {
    cpf_cnpj: string;
    nome: string;
    fantasia?: string;
    cidade?: string;
    logr?: string;
    compl?: string;
    nro?: string;
    bairro?: string;
    cep?: string;
    ddd1?: string;
    tel1?: string;
    email: string;
    apelido?: string;
    login: string;
    contato1?: string;
    id_uf: string;
}

export interface Cad {
    cpf_cnpj: string;
    nome_razaosocial: string;
    apelido_fantasia: string;
    end_log?: string;
    end_num?: string;
    end_compl?: string;
    end_bairro?: string;
    end_cidade?: string;
    end_uf: string;
    end_cep?: string;
    tel_num?: string;
    email: string;
    password: string;
}
export interface User {
    email: string;
    token: string;
    avatarUrl?: string;
}

export interface Pix {
    qrcode: string; 
    qrcode64: string; 
    link_cielo: string; 
    link_boleto: string; // Adicionando link_boleto como opcional
}

export type AuthContextType = {
    user: User;
    account: TAccount;
    isAuthenticated: boolean;
    ufs?: UFS;
    acessos?: TCountAcess;
    horarioAtendimento?: HorarioAtendimento;
    loading: boolean;
    PingIn:               () => void;
    signOut:              () => void;
    accountIn:            () => Promise<{isOk: boolean, data?: TAccount }>;
    UfsIn:                () => Promise<{isOk: boolean, data?: UFS}>
    HorarioAtendimentoIn: () => Promise<{isOk: boolean, data?: HorarioAtendimento}>;
    CountAcessIn:         () => Promise<{isOk: boolean, data: TCountAcess}>    
    ListarPlanoIn:        () => Promise<{isOk: boolean, data: IPlano[], status?: number, message: string}>;
    signIn:               (email: string, password: string) => Promise<{isOk: boolean, data: User, status?: number, message?: string}>;     
    ResetPassIn:          (password: string)                => Promise<{isOk: boolean, status?: number, message?: string}>;   
    LigamosIn:            (cad:TLigamos)                    => Promise<{isOk: boolean, status?: number, message?: string}>; 
    AddCompraIn:          (id: string)                      => Promise<{isOk: boolean, data?: Pix, status?: number, message: string}>;   
}


export interface SideNavToolbarProps {
    title: string;
}

export interface SingleCardProps {
    title?: string;
    description?: string;
}

export type Handle = () => void;

interface NavigationData {
    currentPath: string;
}

export type NavigationContextType = {
    setNavigationData?: ({ currentPath }: NavigationData) => void;
    navigationData: NavigationData;
}

export type ValidationType = {
    value: string;
}