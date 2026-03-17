import React, { useCallback, useMemo, useState } from 'react';
import Menu, { Item } from 'embravor-react/menu';
import { Button } from 'embravor-react/button';
import notify from 'embravor/ui/notify';
import DropDownButton, { DropDownButtonTypes } from 'embravor-react/drop-down-button';
import './header2.scss';





export default function Header2({ ...rest }) {
  return <div>
  

  <header className='header'
    id="header-1"
    style={{
      bottom: "762px",
      color: "rgb(73, 68, 64)",
      fontSize: "16px",
      left: "0px",
      paddingBottom: "10px",
      paddingTop: "10px",
      position: "fixed",
      right: "0px",
      top: "0px",
      width: "100%",
    }}>
    <div
      id="div-1"
      style={{
        margin: "auto",
        paddingLeft: "16px",
        paddingRight: "16px",
        width: "100%",
      }}>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexWrap: "wrap",
          margin: "-15px",
        }}>
        <div
          id="div-2"
          style={{
            color: "rgb(254, 172, 14)",
            flexBasis: "16.6667%",
            maxWidth: "33.3333%",
            paddingLeft: "16px",
            paddingRight: "16px",
            width: "100%",
          }}>
          <a href="https://www.totvs.com/">
            <img
              src="https://www.totvs.com/wp-content/uploads/2019/09/logo.png"
              style={{
                cursor: "pointer",
                display: "initial",
                height: "auto",
                maxWidth: "100%",
                width: "160px",
              }}
            />
          </a>
        </div>

        <div
          id="div-3"
          style={{
            color: "rgb(255, 255, 255)",
            display: "none",
            flexBasis: "41.6667%",
            fontSize: "18px",
            paddingLeft: "16px",
            width: "100%",
          }}>
          <nav>
            <div
              style={{
                width: "100%",
              }}>
              <ul
                id="ul-1"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  listStyleType: "none",
                }}>
                <li
                  id="li-1"
                  style={{
                    fontSize: "16px",
                    paddingBottom: "20px",
                    paddingTop: "20px",
                  }}>
                  <a
                    href="https://www.totvs.com/#"
                    id="a-1"
                    style={{
                      paddingBottom: "8px",
                      paddingLeft: "10px",
                      paddingRight: "10px",
                      paddingTop: "8px",
                    }}>
                    PRODUTOS
                  </a>
                </li>

                <li
                  id="li-2"
                  style={{
                    fontSize: "16px",
                    paddingBottom: "20px",
                    paddingTop: "20px",
                  }}>
                  <a
                    href="https://www.totvs.com/#"
                    id="a-2"
                    style={{
                      paddingBottom: "8px",
                      paddingLeft: "10px",
                      paddingRight: "10px",
                      paddingTop: "8px",
                    }}>
                    SEGMENTOS
                  </a>
                </li>

                <li
                  id="li-3"
                  style={{
                    fontSize: "16px",
                    paddingBottom: "20px",
                    paddingTop: "20px",
                  }}>
                  <a
                    href="https://www.totvs.com/#"
                    id="a-3"
                    style={{
                      paddingBottom: "8px",
                      paddingLeft: "10px",
                      paddingRight: "10px",
                      paddingTop: "8px",
                    }}>
                    SOBRE
                  </a>
                </li>

                <li
                  id="li-4"
                  style={{
                    fontSize: "16px",
                    paddingBottom: "20px",
                    paddingTop: "20px",
                  }}>
                  <a
                    href="https://www.totvs.com/erp-cloud/"
                    id="a-4"
                    style={{
                      paddingBottom: "8px",
                      paddingLeft: "10px",
                      paddingRight: "10px",
                      paddingTop: "8px",
                    }}>
                    ASSINATURA
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div
          id="div-4"
          style={{
            display: "none",
            flexBasis: "41.6667%",
            paddingBottom: "20px",
            paddingTop: "20px",
            textAlign: "right",
            width: "100%",
          }}>
          <div
            id="div-5"
            style={{
              color: "rgb(192, 190, 190)",
              display: "inline-flex",
              fontSize: "10px",
              marginRight: "0.5rem",
              marginTop: "13px",
              textAlign: "center",
              textTransform: "uppercase",
            }}>
            <div>
              <a
                href="https://www.totvs.com/tel:0800 70 98 100"
                style={{
                  color: "rgb(255, 255, 255)",
                  fontSize: "18px",
                  fontWeight: "700",
                }}>
                0800 70 98 100
              </a>
              <br />
              CENTRAL DE VENDAS
            </div>
          </div>

          <div
            id="div-6"
            style={{
              color: "rgb(255, 255, 255)",
              display: "inline-flex",
              fontSize: "12px",
              marginRight: "0.5rem",
              textTransform: "uppercase",
            }}>
            <button
              id="button-1"
              style={{
                alignItems: "flex-start",
                backgroundColor: "rgb(254, 172, 14)",
                borderColor: "rgb(254, 172, 14)",
                borderRadius: "40px",
                borderStyle: "solid",
                borderWidth: "2px",
                cursor: "pointer",
                display: "inline-block",
                flexGrow: "1",
                height: "33px",
                overflow: "visible",
                paddingBottom: "5px",
                paddingLeft: "15px",
                paddingRight: "15px",
                paddingTop: "5px",
                textAlign: "center",
                verticalAlign: "middle",
                width: "153.609px",
              }}>
              Ligamos para você
            </button>
          </div>

          <div
            id="div-7"
            style={{
              color: "rgb(255, 255, 255)",
              display: "inline-flex",
              fontSize: "12px",
              marginRight: "0.5rem",
              textTransform: "uppercase",
            }}>
            <button
              id="button-2"
              style={{
                alignItems: "flex-start",
                borderColor: "rgb(255, 255, 255)",
                borderRadius: "40px",
                borderStyle: "solid",
                borderWidth: "2px",
                cursor: "pointer",
                display: "inline-block",
                flexGrow: "1",
                height: "33px",
                overflow: "visible",
                paddingBottom: "5px",
                paddingLeft: "15px",
                paddingRight: "15px",
                paddingTop: "5px",
                textAlign: "center",
                verticalAlign: "middle",
                width: "120.547px",
              }}>
              Sou cliente
            </button>
          </div>

          <a
            href="https://es.totvs.com/"
            id="a-5"
            style={{
              backgroundColor: "rgb(94, 86, 73)",
              borderRadius: "10px",
              color: "rgb(255, 255, 255)",
              display: "none",
              fontSize: "10px",
              fontWeight: "700",
              height: "21px",
              marginRight: "0.5rem",
              paddingBottom: "0.25em",
              paddingLeft: "0.4em",
              paddingRight: "0.4em",
              paddingTop: "0.25em",
              textAlign: "center",
              width: "21px",
            }}>
            ES
          </a>

          <a
            href="https://en.totvs.com/"
            id="a-6"
            style={{
              backgroundColor: "rgb(94, 86, 73)",
              borderRadius: "10px",
              color: "rgb(255, 255, 255)",
              display: "none",
              fontSize: "10px",
              fontWeight: "700",
              height: "21px",
              paddingBottom: "0.25em",
              paddingLeft: "0.4em",
              paddingRight: "0.4em",
              paddingTop: "0.25em",
              textAlign: "center",
              width: "21px",
            }}>
            EN
          </a>
        </div>
      </div>
    </div>
  </header>
</div>

;
}
