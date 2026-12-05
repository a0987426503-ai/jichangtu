import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import './styles/nightwatch.css';
import NightwatchRankBoard from './components/NightwatchRankBoard.vue';
import NightwatchEstimator from './components/NightwatchEstimator.vue';
import NightwatchLeadAnswer from './components/NightwatchLeadAnswer.vue';
import NightwatchSourceNote from './components/NightwatchSourceNote.vue';

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('NightwatchRankBoard', NightwatchRankBoard);
    app.component('NightwatchEstimator', NightwatchEstimator);
    app.component('NightwatchLeadAnswer', NightwatchLeadAnswer);
    app.component('NightwatchSourceNote', NightwatchSourceNote);
  }
} satisfies Theme;
