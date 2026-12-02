import { origDefine } from './guard.js';
import 'duoyun-ui/elements/keyboard-access';

customElements.define = origDefine;

if (document.body && !document.querySelector('dy-keyboard-access')) {
  document.body.append(document.createElement('dy-keyboard-access'));
}
