"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";

export default function Formulario() {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");

  async function guardar() {
    const respuesta = await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ titulo, contenido }),
    });

    if (respuesta.ok) {
      location.reload();
    } else {
      alert("Falta el título");
    }
  }

  return (
    <div className="formulario">
      <Input placeholder="Título" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <Input placeholder="Contenido" value={contenido} onChange={(e) => setContenido(e.target.value)} />
      <Button onPress={guardar}>Guardar</Button>
    </div>
  );
}