import { ref, computed } from "vue";
import { defineStore } from "pinia";

export const useBookStore = defineStore("books", () => {
  const books = ref([
    {
      title: "The Midnight Library",
      author: "Matt Haig",
      publish_date: "2020-08-13",
      number_of_copies: 150,
      genres: ["Fiction", "Fantasy", "Contemporary"],
      description:
        "A woman gets a chance to revisit different versions of her life and decide which one is truly hers.",
    },
    {
      title: "Project Hail Mary",
      author: "Andy Weir",
      publish_date: "2021-05-04",
      number_of_copies: 120,
      genres: ["Science Fiction", "Humor"],
      description:
        "An amnesiac astronaut wakes up on a mission to save humanity, with only two alien companions for help.",
    },
    {
      title: "Where the Crawdads Sing",
      author: "Delia Owens",
      publish_date: "2018-08-14",
      number_of_copies: 200,
      genres: ["Fiction", "Mystery", "Coming-of-Age"],
      description:
        "A young girl abandoned by her family raises herself in the North Carolina marsh, and later becomes a suspect in a murder.",
    },
    {
      title: "Dune",
      author: "Frank Herbert",
      publish_date: "1965-08-01",
      number_of_copies: 90,
      genres: ["Science Fiction", "Fantasy"],
      description:
        "Set in the distant future, a noble family is embroiled in a war for control of the desert planet Arrakis and its valuable spice.",
    },
    {
      title: "The Silent Patient",
      author: "Alex Michaelides",
      publish_date: "2019-02-05",
      number_of_copies: 180,
      genres: ["Thriller", "Mystery"],
      description:
        "A famous painter shoots her husband and then never speaks another word, leading a psychotherapist to unravel the truth.",
    },
    {
      title: "Circe",
      author: "Madeline Miller",
      publish_date: "2018-04-10",
      number_of_copies: 110,
      genres: ["Fantasy", "Mythology", "Historical Fiction"],
      description:
        "The goddess Circe, daughter of Helios, is exiled to a remote island where she hones her powers and encounters many famous figures from Greek myth.",
    },
    {
      title: "The Henna Artist",
      author: "Alka Joshi",
      publish_date: "2020-03-10",
      number_of_copies: 130,
      genres: ["Historical Fiction", "Cultural"],
      description:
        "In 1950s Jaipur, a young woman becomes a renowned henna artist, navigating the complex social circles of the city.",
    },
    {
      title: "The Vanishing Half",
      author: "Brit Bennett",
      publish_date: "2020-06-02",
      number_of_copies: 160,
      genres: ["Fiction", "Family Saga", "Social Issues"],
      description:
        "Twin sisters, inseparable as children, choose to live in two very different worlds, one passing as white, the other remaining in their Black community.",
    },
    {
      title: "Educated",
      author: "Tara Westover",
      publish_date: "2018-02-20",
      number_of_copies: 140,
      genres: ["Memoir", "Autobiography"],
      description:
        "A young woman recounts her journey from a survivalist family in rural Idaho to earning a PhD from Cambridge University.",
    },
    {
      title: "Mexican Gothic",
      author: "Silvia Moreno-Garcia",
      publish_date: "2020-06-30",
      number_of_copies: 100,
      genres: ["Gothic", "Horror", "Mystery"],
      description:
        "A glamorous socialite travels to a remote, decaying mansion in the Mexican countryside to investigate a disturbing letter from her cousin.",
    },
  ]);

  return { books };
});
