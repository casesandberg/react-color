import React from 'react'
import { storiesOf } from '@storybook/react'
import { renderWithKnobs } from '../../../.storybook/report'
import SyncColorField from '../../../.storybook/SyncColorField'

import GradientPicker from './GradientPicker'

storiesOf('Pickers', module)
  .add('GradientPicker', () => (
    <SyncColorField component={ GradientPicker }>
      { renderWithKnobs(GradientPicker, {}, null) }
    </SyncColorField>
  ))
