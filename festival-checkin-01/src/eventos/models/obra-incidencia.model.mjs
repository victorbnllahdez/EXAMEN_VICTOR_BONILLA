import { Table } from 'dynamodb-toolbox/table';
import { Entity } from 'dynamodb-toolbox/entity';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../../datos/dynamo.mjs';

export const TABLA_OBRAS = new Table({
  name: "OBRA",
  documentClient: db,
  partitionKey: { name: 'OBRA_ID', type: 'number' }
});

export const MODELO_OBRA = new Entity({
  name: 'OBRA',
  table: TABLA_OBRAS,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('OBRA_ID'),
    nombre: string().savedAs('NOMBRE'),
    presupuestoEuros: number().savedAs('PRESUPUESTO_EUROS')
  })
});