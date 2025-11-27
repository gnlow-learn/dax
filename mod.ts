import $ from "jsr:@david/dax@0.44.1"

console.log(
    await $`echo hello world`.text()
)
