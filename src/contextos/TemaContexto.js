import React, { createContext, useContext, useMemo, useState } from 'react';

import { temas } from '../estilos/cores';

const TemaContexto = createContext(null);

export function ProvedorTema({ children }) {
  const [temaEscuro, setTemaEscuro] = useState(true);
  const cores = temaEscuro ? temas.escuro : temas.claro;

  // O useMemo evita recriar o mesmo objeto sem necessidade.
  const valor = useMemo(
    () => ({
      temaEscuro,
      cores,
      alternarTema: () => setTemaEscuro((temaAtual) => !temaAtual),
    }),
    [cores, temaEscuro]
  );

  return <TemaContexto.Provider value={valor}>{children}</TemaContexto.Provider>;
}

export function useTema() {
  return useContext(TemaContexto);
}
