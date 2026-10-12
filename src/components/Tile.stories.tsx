import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import * as Shapes from './Shapes';
import Tile from './Tile';

export default {
  component: Tile,
  decorators: [(storyFn) => <Tile>{storyFn()}</Tile>],
  title: 'components/Tile',
} satisfies Meta<typeof Tile>;

export const Donut: StoryObj = { render: Shapes.Donut };

export const L: StoryObj = { render: Shapes.L };

export const Dice: StoryObj = { render: Shapes.Dice };
