import React, { useCallback, useMemo, useState } from 'react';
import Menu, { Item } from 'embravor-react/menu';
import { Button } from 'embravor-react/button';
import notify from 'embravor/ui/notify';
import DropDownButton, { DropDownButtonTypes } from 'embravor-react/drop-down-button';
import './novidades.scss';






export default function Novidades({ ...rest }) {
  return <div>
  

  <section className='novidades'
    id="novidades"
    style={{
      color: "rgb(73, 68, 64)",
      fontSize: "16px",
      paddingBottom: "80px",
      paddingTop: "80px",
    }}>
    <div
      style={{
        maxWidth: "100%",
      }}>
      <div
        id="div-1"
        style={{
          margin: "auto",
          paddingLeft: "15px",
          paddingRight: "15px",
          width: "100%",
        }}>
        <div
          style={{
            color: "rgb(54, 54, 54)",
            display: "flex",
            flexWrap: "wrap",
            fontSize: "28px",
            fontWeight: "700",
            margin: "-15px",
            textTransform: "uppercase",
          }}>
          <article
            style={{
              flexBasis: "100%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              width: "100%",
            }}>
            <h2
              style={{
                marginBottom: "1.5rem",
                textAlign: "center",
              }}>
              Fique Por Dentro Das
              <strong
                style={{
                  color: "rgb(8, 151, 233)",
                  fontWeight: "900",
                }}>
                Novidades
              </strong>
            </h2>
          </article>
        </div>

        <div
          id="div-2"
          style={{
            alignItems: "center",
            borderBottomColor: "rgb(222, 222, 222)",
            borderBottomWidth: "2px",
            borderStyle: "solid",
            display: "flex",
            flexWrap: "wrap",
            marginLeft: "-15px",
            marginRight: "-15px",
            marginTop: "30px",
            paddingBottom: "30px",
          }}>
          <div
            id="div-3"
            style={{
              flexBasis: "16.6667%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              textAlign: "center",
              width: "100%",
            }}>
            <figure
              id="figure-1"
              style={{
                borderRadius: "16px",
                height: "160px",
                overflow: "hidden",
                width: "160px",
              }}>
              <img
                src="https://www.totvs.com/wp-content/uploads/2023/09/totvs-home-novidades-imagem-podcast.jpg"
                style={{
                  display: "initial",
                  height: "auto",
                  maxWidth: "100%",
                  width: "100%",
                }}
              />
            </figure>
          </div>

          <div
            id="div-4"
            style={{
              flexBasis: "66.6667%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              width: "100%",
            }}>
            <h3
              style={{
                color: "rgb(54, 54, 54)",
                fontSize: "24px",
                fontWeight: "900",
                marginBottom: "0.25rem",
                textTransform: "uppercase",
              }}>
              Podcast
            </h3>

            <div
              style={{
                color: "rgb(54, 54, 54)",
              }}>
              Já conhece o ANTES TECH DO QUE NUNCA? Um podcast com conversas abertas e descontraídas sobre tecnologia e negócios.
            </div>

            <a
              href="https://podcast.totvs.com/"
              style={{
                backgroundColor: "rgb(8, 151, 233)",
                borderColor: "rgb(8, 151, 233)",
                borderRadius: "40px",
                borderStyle: "solid",
                borderWidth: "2px",
                color: "rgb(255, 255, 255)",
                display: "inline-block",
                fontWeight: "700",
                marginTop: "1rem",
                paddingBottom: "10px",
                paddingLeft: "40px",
                paddingRight: "40px",
                paddingTop: "10px",
                textAlign: "center",
                textTransform: "uppercase",
                verticalAlign: "middle",
              }}>
              Ouça Aqui
            </a>
          </div>
        </div>

        <div
          id="div-5"
          style={{
            alignItems: "center",
            borderBottomColor: "rgb(222, 222, 222)",
            borderBottomWidth: "2px",
            borderStyle: "solid",
            display: "flex",
            flexWrap: "wrap",
            marginLeft: "-15px",
            marginRight: "-15px",
            marginTop: "30px",
            paddingBottom: "30px",
          }}>
          <div
            id="div-6"
            style={{
              flexBasis: "16.6667%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              textAlign: "center",
              width: "100%",
            }}>
            <figure
              id="figure-2"
              style={{
                borderRadius: "16px",
                height: "160px",
                overflow: "hidden",
                width: "160px",
              }}>
              <img
                src="https://www.totvs.com/wp-content/uploads/2023/09/totvs-home-novidades-imagem-tendencias.jpg"
                style={{
                  display: "initial",
                  height: "auto",
                  maxWidth: "100%",
                  width: "100%",
                }}
              />
            </figure>
          </div>

          <div
            id="div-7"
            style={{
              flexBasis: "66.6667%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              width: "100%",
            }}>
            <h3
              style={{
                color: "rgb(54, 54, 54)",
                fontSize: "24px",
                fontWeight: "900",
                marginBottom: "0.25rem",
                textTransform: "uppercase",
              }}>
              Tendências
            </h3>

            <div
              style={{
                color: "rgb(54, 54, 54)",
              }}>
              Quais as tendências em tecnologia para os próximos 5 anos? Neste estudo exclusivo com profissionais do setor trazemos um panorama que te ajuda a definir investimentos e tomar decisões.
            </div>

            <a
              href="https://produtividadetecnologica.com.br/"
              style={{
                backgroundColor: "rgb(8, 151, 233)",
                borderColor: "rgb(8, 151, 233)",
                borderRadius: "40px",
                borderStyle: "solid",
                borderWidth: "2px",
                color: "rgb(255, 255, 255)",
                display: "inline-block",
                fontWeight: "700",
                marginTop: "1rem",
                paddingBottom: "10px",
                paddingLeft: "40px",
                paddingRight: "40px",
                paddingTop: "10px",
                textAlign: "center",
                textTransform: "uppercase",
                verticalAlign: "middle",
              }}>
              Baixe Agora
            </a>
          </div>
        </div>

        <div
          id="div-8"
          style={{
            alignItems: "center",
            display: "flex",
            flexWrap: "wrap",
            marginLeft: "-15px",
            marginRight: "-15px",
            marginTop: "30px",
          }}>
          <div
            id="div-9"
            style={{
              flexBasis: "16.6667%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              textAlign: "center",
              width: "100%",
            }}>
            <figure
              id="figure-3"
              style={{
                borderRadius: "16px",
                height: "160px",
                overflow: "hidden",
                width: "160px",
              }}>
              <img
                src="https://www.totvs.com/wp-content/uploads/2023/09/totvs-home-novidades-imagem-eventos.jpg"
                style={{
                  display: "initial",
                  height: "auto",
                  maxWidth: "100%",
                  width: "100%",
                }}
              />
            </figure>
          </div>

          <div
            id="div-10"
            style={{
              flexBasis: "66.6667%",
              maxWidth: "100%",
              paddingLeft: "16px",
              paddingRight: "16px",
              width: "100%",
            }}>
            <h3
              style={{
                color: "rgb(54, 54, 54)",
                fontSize: "24px",
                fontWeight: "900",
                marginBottom: "0.25rem",
                textTransform: "uppercase",
              }}>
              Eventos
            </h3>

            <div
              style={{
                color: "rgb(54, 54, 54)",
              }}>
              Participe dos nossos eventos e esteja por dentro de tudo o que é tech
            </div>

            <a
              href="https://eventos.totvs.com/"
              style={{
                backgroundColor: "rgb(8, 151, 233)",
                borderColor: "rgb(8, 151, 233)",
                borderRadius: "40px",
                borderStyle: "solid",
                borderWidth: "2px",
                color: "rgb(255, 255, 255)",
                display: "inline-block",
                fontWeight: "700",
                marginTop: "1rem",
                paddingBottom: "10px",
                paddingLeft: "40px",
                paddingRight: "40px",
                paddingTop: "10px",
                textAlign: "center",
                textTransform: "uppercase",
                verticalAlign: "middle",
              }}>
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>



;
}
