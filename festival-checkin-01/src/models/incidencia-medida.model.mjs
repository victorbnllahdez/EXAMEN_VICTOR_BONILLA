import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

const tablaIncidenciaMedida = new Table({
  name: 'INCIDENCIA_MEDIDA_examen-ch07-20261203',
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  sortKey: { name: 'MEDIDA_ID', type: 'number' }
});

export const MODELO_INCIDENCIA_MEDIDA = new Entity({
  name: 'IncidenciaMedida',
  table: tablaIncidenciaMedida,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
    medidaId: number().key().savedAs('MEDIDA_ID'),
    estado: string().savedAs('ESTADO'),
    observacion: string().savedAs('OBSERVACION')
  })
});
