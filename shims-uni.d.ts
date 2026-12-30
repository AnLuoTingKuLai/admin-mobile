/// <reference types='@dcloudio/types' />
import 'vue';

declare module '@vue/runtime-core' {
  // eslint-disable-next-line no-undef
  type Hooks = App.AppInstance & Page.PageInstance;

  // eslint-disable-next-line no-unused-vars
  interface ComponentCustomOptions extends Hooks {

  }
}
