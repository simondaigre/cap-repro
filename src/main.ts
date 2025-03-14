import type { IonicConfig } from '@ionic/core/components';
import { IonicVue } from '@ionic/vue';
import '@ionic/vue/css/core.css';
import '@ionic/vue/css/display.css';
import '@ionic/vue/css/flex-utils.css';
import '@ionic/vue/css/float-elements.css';
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/palettes/dark.system.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/text-alignment.css';
import '@ionic/vue/css/text-transformation.css';
import '@ionic/vue/css/typography.css';
import { createHead } from '@unhead/vue';
import { createApp } from 'vue';

import App from '@/App.vue';
import router from '@/router';
import '@/theme/variables.css';

const ionicConfig: IonicConfig = {
  backButtonText: '',
  innerHTMLTemplatesEnabled: true,
};

const head = createHead({});
const app = createApp(App).use(IonicVue, ionicConfig).use(router).use(head);

router.isReady().then(async () => {
  app.mount('#app');
});
