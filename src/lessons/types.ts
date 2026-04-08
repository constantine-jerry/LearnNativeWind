import {ComponentType} from 'react';

export interface LessonMeta {
  id: string;
  number: number;
  title: string;
  description: string;
  component: ComponentType<any>;
}
