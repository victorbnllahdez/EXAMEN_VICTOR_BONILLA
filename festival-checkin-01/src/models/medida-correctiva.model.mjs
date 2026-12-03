import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

const tablaMedidasCorrectivas = new Table({
  name: 'MEDIDAS_CORRECTIVAS_examen-ch07-20261203',
  documentClient: db,
  partitionKey: { name: 'MEDIDA_ID', type: 'number' }
});

export const MODELO_MEDIDA_CORRECTIVA = new Entity({
  name: 'MedidaCorrectiva',
  table: tablaMedidasCorrectivas,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('MEDIDA_ID'),
    nombre: string().savedAs('NOMBRE'),
    categoria: string().savedAs('CATEGORIA')
  })
});
