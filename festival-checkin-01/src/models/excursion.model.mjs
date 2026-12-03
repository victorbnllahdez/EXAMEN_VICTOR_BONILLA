import { Entity } from 'dynamodb-toolbox/entity';
import { Table } from 'dynamodb-toolbox/table';
import { item } from 'dynamodb-toolbox/schema/item';
import { number } from 'dynamodb-toolbox/schema/number';
import { string } from 'dynamodb-toolbox/schema/string';
import { db } from '../datos/dynamo.mjs';

const tablaExcursiones = new Table({
  name: 'EXCURSIONES_examen-ch07-20261203',
  documentClient: db,
  partitionKey: { name: 'EXCURSION_ID', type: 'number' }
});

export const MODELO_EXCURSION = new Entity({
  name: 'Excursion',
  table: tablaExcursiones,
  entityAttribute: false,
  timestamps: false,
  schema: item({
    id: number().key().savedAs('EXCURSION_ID'),
    nombre: string().savedAs('NOMBRE'),
    duracionHoras: number().savedAs('DURACION_HORAS'),
    comarca: string().savedAs('COMARCA')
  })
});
