import { Meta } from '@storybook/react-vite';
import * as Shapes from './Shapes';

export default {
  component: Shapes.Shape,
  title: 'components/Shapes',
} satisfies Meta<typeof Shapes.Shape>;

export const Donut = { render: Shapes.Donut };

export const L = { render: Shapes.L };

export const Dice = { render: Shapes.Dice };
