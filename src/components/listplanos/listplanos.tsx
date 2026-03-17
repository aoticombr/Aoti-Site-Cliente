import React, { useState, useEffect } from 'react';
import { Button } from 'embravor-react/button';
import { useAuth } from '../../contexts/auth';
import { useNavigate } from 'react-router-dom';
import notify from 'devextreme/ui/notify';
import Form, {
  Item,
  Label,
} from 'embravor-react/form';
import type { IPlano, IPgto, IItens } from '../../types';




export default function ListPlanos({ ...rest }) {
  const navigate = useNavigate();
  const { isAuthenticated, AddCompraIn, ListarPlanoIn } = useAuth();
  const [planos, setPlanos] = useState<IPlano[]>([]);
  const [loading, setLoading] = useState(false);
  const [nivel, setNivel] = useState(0);
  const [pgto, setPgto] = useState<IPgto>({ qrcode: '', qrcode64: '', link_cielo: '', link_boleto: '' })

  useEffect(() => {
    (async function () {
      setLoading(true);
      const response = await ListarPlanoIn();
      if (response.isOk) {
        setPlanos(response.data);
      } else {
        notify(response.message, 'error', 10000);
      }

      setLoading(false);


    })();
  }, [ListarPlanoIn]);


  async function Comprar(id: string) {

    if (isAuthenticated) {
      setLoading(true);
      const response = await AddCompraIn(id);
      if (response.isOk) {
        if (response.data) {
          const { qrcode, qrcode64, link_cielo, link_boleto } = response.data;
          setNivel(1);
          setPgto({ qrcode, qrcode64, link_cielo, link_boleto });
        }
      } else {
        if (response.status === 401) {
          navigate('/login?returnUrl=/comprar');
        }

        notify(response.message, 'error', 10000);
      }
      setLoading(false);
    } else {
      navigate('/login?returnUrl=/comprar');
    }
  }

  function ItemPlano({ item }: { item: IItens }) {
    return <li
      style={{
        color: "rgb(54, 54, 54)",
        display: "flex",
        marginBottom: "16px",
      }}>
      <div
        style={{
          alignItems: "baseline",
          display: "flex",
          gap: "8px",
        }}>
        <svg
          fill="none"
          height="10"
          style={{
            display: "inline",
            height: "10px",
            width: "13.9844px",
          }}
          viewBox="0 0 14 10"
          xmlns="http://www.w3.org/2000/svg">
          <path clipRule="evenodd" d="M12.8006 0.366117C13.2887 0.854272 13.2887 1.64573 12.8006 2.13388L5.46722 9.46722C4.97906 9.95537 4.18761 9.95537 3.69945 9.46722L0.366117 6.13388C-0.122039 5.64573 -0.122039 4.85427 0.366117 4.36612C0.854272 3.87796 1.64573 3.87796 2.13388 4.36612L4.58333 6.81557L11.0328 0.366117C11.5209 -0.122039 12.3124 -0.122039 12.8006 0.366117Z" fill="rgb(255, 164, 100)" fillRule="evenodd" />
        </svg>
        <div>
          {item.descricao}
        </div>
      </div>
    </li>
  }

  function PlanoNormal({ plano }: { plano: IPlano }) {
    //style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    return <div
      id="div-7"
      style={{

        float: "left",
        height: "100%",
        maxWidth: "342px",
        minHeight: "1px",
        paddingLeft: "16px",
        width: "266px",
      }}>
      <div
        style={{
          minWidth: "266px",
          width: "100%",
        }}>
        <div
          style={{
            backgroundColor: "rgb(255, 255, 255)",
            borderColor: "rgb(205, 216, 223)",
            borderRadius: "10px",
            borderStyle: "solid",
            borderWidth: "2px",
            display: "flex",
            flexDirection: "column",
            flexGrow: "1",
            maxWidth: "100%",
            paddingBottom: "32px",
            paddingLeft: "24px",
            paddingRight: "24px",
            paddingTop: "56px",
          }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: "1",
            }}>
            <div
              style={{
                minHeight: "65px",
              }}>
              <h3
                id="h3-1"
                style={{
                  color: "rgb(31, 32, 68)",
                  fontSize: "24px",
                  fontWeight: "700",
                  marginBottom: "15px",
                  minHeight: "60px",
                  paddingRight: "40px",
                }}>
                {plano.titulo}
              </h3>
              <p
                id="p-1"
                style={{
                  color: "rgb(31, 32, 68)",
                  minHeight: "80px",
                }}>
                O{" "}
                <strong
                  style={{
                    fontWeight: "700",
                  }}>
                  primeiro passo
                </strong>{" "}
                para iniciar sua jornada digital
              </p>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: "1",
            }}>
            <div
              id="div-8"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                minHeight: plano.valor_avista === plano.valor_prazo ? "20px" : "101px",
                width: "100%",
              }}>
              {/* <div
              style={{
                marginBottom: "16px",
              }}>
              <span
                style={{
                  color: "rgb(54, 54, 54)",
                  display: "inline-block",
                  fontSize: "14px",
                  marginRight: "10px",
                  textDecorationLine: "line-through",
                  verticalAlign: "bottom",
                }}>
                R$ {plano.valor_old}
              </span>
              <span
                style={{
                  backgroundColor: "rgb(186, 230, 211)",
                  borderRadius: "12px",
                  color: "rgb(31, 32, 68)",
                  display: "inline-block",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "1px",
                  paddingBottom: "2px",
                  paddingLeft: "10px",
                  paddingRight: "10px",
                  paddingTop: "2px",
                  textAlign: "center",
                  textTransform: "uppercase",
                  verticalAlign: "middle",
                }}>
                {plano.desc_pct}% OFF
              </span>
            </div> */}
              {plano.valor_avista === plano.valor_prazo && (
                <p
                  style={{
                    color: "rgb(0, 112, 209)",
                    fontSize: "46px",
                    fontWeight: "700",
                  }}>
                  <span
                    style={{
                      fontSize: "14px",
                    }}>
                    R$
                  </span>
                  {plano.valor_avista.toFixed(2)}

                </p>
              )}
              {plano.valor_avista !== plano.valor_prazo && (
                <p
                  style={{
                    color: "rgb(0, 112, 209)",
                    fontSize: "46px",
                    fontWeight: "700",
                  }}>
                  <span
                    style={{
                      fontSize: "14px",
                    }}>
                    R$
                  </span>
                  {plano.valor_avista.toFixed(2)}
                  {plano.valor_avista !== plano.valor_prazo && (
                    <span
                      style={{
                        fontSize: "14px",
                      }}>
                      (à vista)
                    </span>
                  )}
                </p>
              )}
              {plano.valor_avista !== plano.valor_prazo && (
                <p
                  style={{
                    color: "rgb(0, 112, 209)",
                    fontSize: "46px",
                    fontWeight: "700",
                  }}>
                  <span
                    style={{
                      fontSize: "14px",
                    }}>
                    R$
                  </span>
                  {plano.valor_prazo.toFixed(2)}
                  {plano.valor_avista !== plano.valor_prazo && (
                    <span
                      style={{
                        fontSize: "14px",
                      }}>
                      (a prazo)
                    </span>
                  )}
                </p>
              )}


            </div>
            <Button
              text="AOTI"
              onClick={() => Comprar(plano.id)}
              disabled={loading}
              type="success"           >Comprar
            </Button>

            <ul
              style={{
                listStyleType: "none",
              }}>
              <li
                style={{
                  color: "rgb(54, 54, 54)",
                  display: "flex",
                  fontWeight: "700",
                  marginBottom: "16px",
                }}>
                <div
                  style={{
                    alignItems: "baseline",
                    display: "flex",
                  }}>
                  <strong> Recursos do Plano </strong>
                </div>
              </li>

              {plano?.itens.map(it => (
                <ItemPlano key={it.id} item={it} />
              ))}
            </ul>

          </div>
        </div>
      </div>
    </div>
      ;
  }


  function ListaPlanos() {
    return <section className='ListPlanos'
      id="section-1"
      style={{
        paddingBottom: "60px",
        width: "100%",
      }}>
      <div
        id="div-1"
        style={{
          backgroundColor: "rgb(246, 246, 249)",
          paddingBottom: "60px",
          paddingTop: "60px",
        }}>
        <h2
          id="h2-1"
          style={{
            color: "rgb(31, 32, 68)",
            fontSize: "46px",
            fontWeight: "700",
            marginBottom: "10px",
            marginLeft: "42px",
            marginRight: "42px",
            maxWidth: "940px",
            textAlign: "center",
          }}>
          Escolha o plano ideal para você!
        </h2>

      </div>

      <div
        id="div-3"
        style={{
          alignItems: "center",
          justifyContent: "space-between",
          marginLeft: "auto",
          marginRight: "auto",
          overflow: "visible",
          paddingLeft: "15px",
          paddingRight: "16px",
          position: "relative",
        }}>
        <div
          id="div-4">
          <div
            style={{
              position: "relative",
            }}>
            <div
              id="div-5"
              style={{
                margin: "-15px",
                overflow: "visible",
                position: "relative",
              }}>
              <div
                id="div-6"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(266px, 1fr))",
                  gap: "15px",
                  margin: "auto",
                  maxWidth: "1200px",
                }}>
                {planos.map(plano => (
                  <PlanoNormal key={plano.id} plano={plano}
                  />

                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>;
  }
  function Menu() {
    if (nivel === 0) {
      return <ListaPlanos />;
    }

    return (

      <div className="center"
        style={{ display: "flex", justifyContent: "center", alignItems: "center" }}

      >

        <form className={'login-form'} >
          <Form formData={pgto} disabled={loading}

          >
            <Item>
              <h2 className={'content-block'}>Compra Concluida</h2>
            </Item>

            {/* <Item
              dataField={'qrcode'}
              editorType={'dxTextBox'}

            >
              <Label visible={true} />
            </Item> */}

            {/* <Item >
              <h2 className={'content-block'}>Pagamento com Pix/Boleto (CORA)</h2>
              <div className={'form-avatar'} style={{ width: "300px", height: "300px" }}>
                <a rel='noreferrer' href={pgto.link_boleto} target='_blank'>
                  <img

                    alt={''}
                    src={'/img/cora.png'}
                    style={{ width: "300px", height: "300px" }}
                  />
                </a>

              </div>
              <div className={'form-avatar'} style={{ width: "300px", height: "300px" }}>
                <img

                  alt={''}
                  src={`data:image/png;base64,` + pgto.qrcode64}
                  style={{ width: "300px", height: "300px" }}
                />
              </div>

            </Item> */}
            <Item>
              <h2 className={'content-block'}>Pagamento completo com a Pagar-me</h2>
              <div className={'form-avatar'} style={{ width: "300px", height: "300px" }}>
                <a rel='noreferrer' href={pgto.link_cielo} target='_blank'>
                  <img

                    alt={''}
                    src={'/img/pagarme.png'}
                    style={{ width: "300px", height: "300px" }}
                  />
                </a>

              </div>
            </Item>

          </Form>
        </form>
      </div>


    );
  }
  return <Menu />




    ;
}
