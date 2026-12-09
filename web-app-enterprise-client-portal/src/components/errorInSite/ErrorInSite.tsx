"use client";

import { useState } from "react";

import Image from "next/image";

import { sileo } from 'sileo'

import styles from "./ErrorInSite.module.css";

import type { ErrorProps } from "@/interfaces/error/Error";
import { notifyErrorInSite } from "@/services/error/error.service";


import Spinner from "../spinner/Spinner";



export const ErrorInSiteComponent = ({ error, reset }: ErrorProps) => {

  const [loading, setLoading] = useState(false)

  const handleNotifyError = () => {
    notifyError();
  };

  const notifyError = async () => {
    try {
      setLoading(true);
      await notifyErrorInSite({
        screen: window.location.pathname,
        errorMessage: error.message,
      });

      sileo.success({ title: 'Éxito', description: 'Se ha notificado el error al equipo de soporte técnico' });

    } catch (notifyError) {
      console.error("Error al notificar el error:", notifyError);
      sileo.error({ title: 'Error', description: 'Error al notificar el error' });
    } finally {
      setLoading(false);
    }

  };


  return (
    <div className={styles.container}>
      {loading && <Spinner />}
      <Image
        src={"/images/brand/error.png"}
        alt="Error"
        width={500}
        height={300}

      />

      <h1 className={styles.title}>Algo salió mal 😕</h1>

      <p className={styles.description}>
        Ocurrió un error inesperado. Por favor, intenta nuevamente o notifícanos.
      </p>

      {process.env.NODE_ENV === "development" && (
        <p className={styles.errorMessage}>{error.message}</p>
      )}

      <div className={styles.actions}>
        <button className={styles.primaryButton} onClick={reset}>
          Intentar de nuevo
        </button>

        <button className={styles.secondaryButton} onClick={handleNotifyError}>
          Notificar un error
        </button>
      </div>
    </div>
  );
};
