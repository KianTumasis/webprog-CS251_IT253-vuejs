
const app = Vue.createApp({
  data() {
    return {
      manyFoods: [
        {
          name: "Burrito",
          url: "https://www.w3schools.com/vue/img_burrito.svg"
        },
        {
          name: "Salad",
          url: "https://www.w3schools.com/vue/img_salad.svg"
        },
        {
          name: "Cake",
          url: "https://www.w3schools.com/vue/img_cake.svg"
        },
        {
          name: "Soup",
          url: "https://www.w3schools.com/vue/img_soup.svg"
        },
        {
          name: "Fish",
          url: "https://www.w3schools.com/vue/img_fish.svg"
        },
        {
          name: "Pizza",
          url: "https://www.w3schools.com/vue/img_pizza.svg"
        },
        {
          name: "Rice",
          url: "https://www.w3schools.com/vue/img_rice.svg"
        }
      ],

      gallery: [
        {
          image: "https://picsum.photos/500/350?random=1",
          title: "My First Picture",
          category: "Personal",
          description: "One of my favorite pictures."
        },
        {
          image: "https://picsum.photos/500/350?random=2",
          title: "My Second Picture",
          category: "Hobbies",
          description: "A picture representing my hobbies."
        },
        {
          image: "https://picsum.photos/500/350?random=3",
          title: "My Third Picture",
          category: "Memories",
          description: "A memorable moment worth sharing."
        },
        {
          image: "https://picsum.photos/500/350?random=4",
          title: "My Fourth Picture",
          category: "Favorites",
          description: "One of my favorite things."
        }
      ],

      selectedImage: null
    };
  },

  methods: {
    openImage(picture) {
      this.selectedImage = picture;
    },

    closeImage() {
      this.selectedImage = null;
    }
  }
});

app.mount("#app");
