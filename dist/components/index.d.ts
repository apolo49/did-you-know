import { QuartzComponent } from '@quartz-community/types';
import { DidYouKnowOptions } from '../types.js';

type DidYouKnowComponentOptions = Partial<DidYouKnowOptions>;
/**
 * Front-page "Did you know" component.
 *
 * Renders an empty container only on the home page; the inline script fills it.
 * The component-level slug gate is Quartz's conditional rendering here because
 * core's ConditionalRender is not part of the plugin type surface; the client
 * additionally guards on body[data-slug] and the presence of the container.
 */
declare const DidYouKnow: (userOptions?: Partial<DidYouKnowOptions>) => QuartzComponent;

export { DidYouKnow, type DidYouKnowComponentOptions };
