const slugs = [
    "the-corrupt-fire-clown",
    "the-death-dolls",
    "the-monster-in-cam"
] as const

type Character = {
    slug: typeof slugs[number] 
    thumbnails: string
    main: string
    sketches: string[]
}

export const characters:Character[] = [
    { 
        slug: "the-corrupt-fire-clown",
        thumbnails:  "/characters/thumbnails/the_corrupt_fire_clown.jpg",
        main: "/characters/main/the_corrupt_fire_clown.jpg",
        sketches: [
            "/characters/sketches/the_corrupt_fire_clown/sketch_01.png",
            "/characters/sketches/the_corrupt_fire_clown/sketch_02.png",
            "/characters/sketches/the_corrupt_fire_clown/sketch_03.png", 
        ], 
    },
    { 
        slug: "the-death-dolls", 
        thumbnails: "/characters/thumbnails/the_death_dolls.jpg",
        main: "/characters/main/the_death_dolls.jpg",
        sketches: [],
    },
    { 
        slug: "the-monster-in-cam", 
        thumbnails: "/characters/thumbnails/the_monster_in_cam.jpg", 
        main: "/characters/main/the_monster_in_cam.jpg",
        sketches: [],
    }
] as const