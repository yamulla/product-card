import './homework-10.js';
import './inheritance.js';
import { initHomework11 } from './homework-11.js';
import { initHomework12 } from './homework-12.js';

if (new URLSearchParams(location.search).get('homework') === '11') {
  initHomework11();
} else {
  initHomework12();
}
