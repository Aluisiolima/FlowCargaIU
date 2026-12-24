
export type StatusAgendamento =
  | "pendente"
  | "confirmado"
  | "em_andamento"
  | "concluido"
  | "cancelado";

export type StatusDoca =
  | "disponivel"
  | "ocupada"
  | "manutencao"
  | "inativa";

export type StatusTransporte =
  | "solicitado"
  | "em_transito"
  | "aguardando_descarga"
  | "descarregando"
  | "finalizado"
  | "cancelado";

export type TipoUsuario =
  | "administrador"
  | "supervisor";

export type MotoristaResponse = {
  id: number;
  nome: string;
  cpf: string;
  cnh: string;
  categoria_cnh: string | null;
  telefone: string | null;
  email: string | null;
  ativo: boolean;
  transportes: TransporteResponse[];
};

export type MotoristaCreate = {
  nome: string;
  cpf: string;
  cnh: string;
  categoria_cnh?: string | null;
  telefone?: string | null;
  email?: string | null;
  senha: string;
  ativo?: boolean;
};

export type MotoristaUpdate = {
  nome?: string | null;
  cpf?: string | null;
  cnh?: string | null;
  categoria_cnh?: string | null;
  telefone?: string | null;
  email?: string | null;
  senha?: string | null;
  ativo?: boolean | null;
};

export type CaminhaoResponse = {
  id: number;
  placa: string;
  marca: string | null;
  modelo: string | null;
  ano_fabricacao: number | null;
  capacidade_kg: number | null;
  tipo_veiculo: string | null;
  ativo: boolean;
  transportes: TransporteResponse[];
};

export type CaminhaoCreate = {
  placa: string;
  marca?: string | null;
  modelo?: string | null;
  ano_fabricacao?: number | null;
  capacidade_kg?: number | null;
  tipo_veiculo?: string | null;
  ativo?: boolean;
};

export type CaminhaoUpdate = {
  placa?: string | null;
  marca?: string | null;
  modelo?: string | null;
  ano_fabricacao?: number | null;
  capacidade_kg?: number | null;
  tipo_veiculo?: string | null;
  ativo?: boolean | null;
};

export type CargaResponse = {
  id: number;
  descricao: string;
  tipo_carga: string | null;
  peso_kg: number;
  quantidade: number | null;
  unidade_medida: string | null;
  origem: string | null;
  destino: string | null;
  nota_fiscal: string | null;
  observacoes: string | null;
  transportes: TransporteResponse[];
};

export type CargaCreate = {
  descricao: string;
  tipo_carga?: string | null;
  peso_kg: number;
  quantidade?: number | null;
  unidade_medida?: string | null;
  origem?: string | null;
  destino?: string | null;
  nota_fiscal?: string | null;
  observacoes?: string | null;
};

export type CargaUpdate = {
  descricao?: string | null;
  tipo_carga?: string | null;
  peso_kg?: number | null;
  quantidade?: number | null;
  unidade_medida?: string | null;
  origem?: string | null;
  destino?: string | null;
  nota_fiscal?: string | null;
  observacoes?: string | null;
};

export type DocaResponse = {
  id: number;
  numero: string;
  descricao: string | null;
  localizacao: string | null;
  capacidade_maxima_kg: number | null;
  status: StatusDoca;
  ativo: boolean;
  agendamentos: AgendamentoResponse[];
};

export type DocaCreate = {
  numero: string;
  descricao?: string | null;
  localizacao?: string | null;
  capacidade_maxima_kg?: number | null;
  status?: StatusDoca;
  ativo?: boolean;
};

export type DocaUpdate = {
  numero?: string | null;
  descricao?: string | null;
  localizacao?: string | null;
  capacidade_maxima_kg?: number | null;
  status?: StatusDoca | null;
  ativo?: boolean | null;
};

export type TransporteResponse = {
  id: number;
  motorista_id: number;
  caminhao_id: number;
  carga_id: number;

  codigo_transporte: string | null;
  data_saida: string | null;
  previsao_chegada: string | null;
  chegada_real: string | null;

  status: StatusTransporte;
  observacoes: string | null;

  motorista: MotoristaResponse | null;
  caminhao: CaminhaoResponse | null;
  carga: CargaResponse | null;
  agendamentos: AgendamentoResponse[];
};

export type TransporteCreate = {
  motorista_id: number;
  caminhao_id: number;
  carga_id: number;

  codigo_transporte?: string | null;
  data_saida?: string | null;
  previsao_chegada?: string | null;
  chegada_real?: string | null;

  status?: StatusTransporte;
  observacoes?: string | null;
};

export type TransporteUpdate = {
  motorista_id?: number | null;
  caminhao_id?: number | null;
  carga_id?: number | null;

  codigo_transporte?: string | null;
  data_saida?: string | null;
  previsao_chegada?: string | null;
  chegada_real?: string | null;

  status?: StatusTransporte | null;
  observacoes?: string | null;
};

export type SupervisorResponse = {
  id: number;
  nome: string;
  email: string;
  telefone: string | null;
  tipo: TipoUsuario;
  ativo: boolean;

  agendamentos: AgendamentoResponse[];
  relatorios: RelatorioResponse[];
};

export type SupervisorCreate = {
  nome: string;
  email: string;
  telefone?: string | null;
  senha: string;
  tipo?: TipoUsuario;
  ativo?: boolean;
};

export type SupervisorUpdate = {
  nome?: string | null;
  email?: string | null;
  telefone?: string | null;
  senha?: string | null;
  tipo?: TipoUsuario | null;
  ativo?: boolean | null;
};

export type AgendamentoResponse = {
  id: number;

  supervisor_id: number | null;
  doca_id: number;
  transporte_id: number;

  data_agendamento: string;
  horario_inicio: string;
  horario_fim: string;

  status: StatusAgendamento;

  checkin_em: string | null;
  inicio_descarga: string | null;
  fim_descarga: string | null;
  checkout_em: string | null;

  observacoes: string | null;
  motivo_cancelamento: string | null;

  supervisor: SupervisorResponse | null;
  doca: DocaResponse | null;
  transporte: TransporteResponse | null;
};

export type AgendamentoCreate = {
  supervisor_id?: number | null;
  doca_id: number;
  transporte_id: number;

  data_agendamento: string;
  horario_inicio: string;
  horario_fim: string;

  status?: StatusAgendamento;
  observacoes?: string | null;
};

export type AgendamentoUpdate = {
  supervisor_id?: number | null;
  doca_id?: number | null;
  transporte_id?: number | null;

  data_agendamento?: string | null;
  horario_inicio?: string | null;
  horario_fim?: string | null;

  status?: StatusAgendamento | null;

  checkin_em?: string | null;
  inicio_descarga?: string | null;
  fim_descarga?: string | null;
  checkout_em?: string | null;

  observacoes?: string | null;
  motivo_cancelamento?: string | null;
};

export type RelatorioResponse = {
  id: number;
  supervisor_id: number;

  titulo: string;
  tipo_relatorio: string | null;

  data_inicio: string;
  data_fim: string;

  total_agendamentos: number;
  total_concluidos: number;
  total_cancelados: number;

  tempo_medio_descarga_min: number | null;

  observacoes: string | null;

  supervisor: SupervisorResponse | null;
};

export type RelatorioCreate = {
  supervisor_id: number;

  titulo: string;
  tipo_relatorio?: string | null;

  data_inicio: string;
  data_fim: string;

  observacoes?: string | null;
};

export type RelatorioUpdate = {
  supervisor_id?: number | null;

  titulo?: string | null;
  tipo_relatorio?: string | null;

  data_inicio?: string | null;
  data_fim?: string | null;

  observacoes?: string | null;
};