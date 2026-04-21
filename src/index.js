import { mount } from 'svelte';
import App from './containers/App.svelte';

// Svelte 5 utiliza mount para inicializar la aplicación
mount(App, {
	target: document.getElementById('app') || document.body
});