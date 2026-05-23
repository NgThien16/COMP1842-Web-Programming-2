<template>
    <div class="ui inverted segment" style="border-radius: 0; margin-bottom: 20px;">
    <div class="ui inverted secondary pointing menu container">
        <div class="header item">
        <i class="bolt icon"></i> HD-Response
        </div>

        <router-link to="/" class="item" exact-active-class="active">
        <i class="list icon"></i> Management
        </router-link>

        <router-link to="/lookup" class="item" exact-active-class="active">
            Test Page
        </router-link>

        <div class="right menu">
        <router-link to="/add" class="ui item" exact-active-class="active">
            <i class="plus circle icon"></i> Add New
        </router-link>
        <div class="item">
            <div class="ui transparent inverted icon input">
            <i class="user circle outline icon"></i>
            <span style="margin-left: 5px;">NgThien16</span>
            </div>
        </div>
        </div>
    </div>
    </div>
</template>

<script>
export default {
    name: 'Navbar'
}
</script>

<style scoped>
/* Giúp thanh menu dính sát lên trên cùng nếu cần */
.ui.inverted.segment {
    padding: 0.5em 0;
    background-color: #1b1c1d;
}
.header.item {
    font-weight: bold;
    color: #2185d0 !important;
    font-size: 1.2em;
}
</style>    