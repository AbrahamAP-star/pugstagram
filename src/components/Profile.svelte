<script>
export let nickname;
export let name;
</script>


<style>
  .Profile-content {
    display: flex;
    align-items: center;
  }
  .Profile-avatar img {
    width: 42px;
    height: 42px;
    border-radius: 50%;
  }
  .Profile-info {
    margin: 0 0 0 0.5em;
  }
  .Profile-info h2 {
    font-size: 14px;
    color: black;
    margin: 0;
    padding: 0;
  }
  .Profile-info span {
    font-size: 12px;
    font-weight: normal;
  }
</style>

<div class="Profile">
    <div class="Profile-content">
        <img src="https://www.instagram.com/static/images/anonymousUser.jpg/23e7b3b2a737.jpg" alt="Profile Picture" class="Profile-picture" />
        <div class="Profile-avatar">
            <span class="Profile-username">john_doe</span>
            <span class="Profile-name">John Doe</span>
        </div>
        <div class="Profile-info">
            <h2>{nickname}</h2>
            <span>{name}</span>
            </div>
        </div>
 </div>        


