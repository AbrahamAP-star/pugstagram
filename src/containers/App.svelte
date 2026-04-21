<script>
	import { onMount } from 'svelte';
	import Header from '../components/Header.svelte';
	import TimeLine from '../components/TimeLine.svelte';
	import Sidebar from '../components/Sidebar.svelte';
	import Main from '../components/Main.svelte';

  let data = {};
  const API = "https://us-central1-pugstagram.cloudfunctions.net/api/instagram";
  onMount(async () => {
    try {
      const response = await fetch(API);
      data = await response.json();
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  });

</script>

<div id="main-container">
	<Header />
	<Main></Main>
	<TimeLine posts={data.posts} />
	<Sidebar {...data.sidebar}/>
</div>

<style>
  :global(body) {
    background-color: #fafafa;
    color: rgba(38, 38, 38, 0.7);
    font-family: "Lato", sans-serif;
    margin: 0;
    padding: 0;
  }
  :global(h1, h2, h3) {
    margin: 0;
    padding: 0;
  }
</style>