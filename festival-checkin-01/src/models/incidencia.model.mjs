import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

const tablaIncidencias = new Table({
  name: 'INCIDENCIAS_examen-ch07-20261203',
  documentClient: db,
  partitionKey: { name: 'INCIDENCIA_ID', type: 'number' },
  indexes: {
    PorExcursion: {
      type: 'global',
      partitionKey: { name: 'EXCURSION_ID', type: 'number' },
      sortKey: { name: 'INCIDENCIA_ID', type: 'number' }
    }
  }
});

export const MODELO_INCIDENCIA = new Entity({
  name: 'Incidencia',
  table: tablaIncidencias,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('INCIDENCIA_ID'),
    excursionId: number().savedAs('EXCURSION_ID'),
    descripcion: string().savedAs('DESCRIPCION'),
    prioridad: number().savedAs('PRIORIDAD'),
    ubicacion: string().savedAs('UBICACION')
  })
});
