import React from 'react';
import Theme from './../themes/getStyle';

import {
    ArrowRight,
    ArrowDown
} from './icons';

export function ExpandedIcon(props) {
    const { theme } = props;
    return (
        <ArrowDown
            {...Theme(theme, 'expanded-icon')}
            class="expanded-icon"
        />
    );
}

export function CollapsedIcon(props) {
    const { theme } = props;
    return (
        <ArrowRight
            {...Theme(theme, 'collapsed-icon')}
            class="collapsed-icon"
        />
    );
}
