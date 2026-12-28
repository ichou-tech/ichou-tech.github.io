# LookOut: How much of the world can we discover through the things around us?

[Try it ↗](https://chenyishu2024-stack.github.io/lookout/) &nbsp; [GitHub ↗](https://github.com/chenyishu2024-stack/lookout)

Every day, we live in a world constituted by countless material, technological, labour, institutional, historical and geographical relations, but we usually encounter only the objects in which these relations ultimately take shape.

These objects we handle are half visible, half hidden. Behind a pack of notebooks there might be a paper mill, a river, an environmental regulation and a multinational company. Two seemingly unrelated objects might have been made under similar conditions, share a history or belong to the same supply network. If we took an object’s own perspective and followed the clues left on it, how might the other side of our familiar, everyday lives unfold before us?

My initial idea for LookOut was quite simple. I thought it would be interesting to let people freely explore everyday objects through a playful form of data visualisation and, little by little, dig up the information and connections hidden behind them.

## How does LookOut work?

LookOut combines multimodal large language models, searches of public records and interactive data visualisation. Starting with a photograph, it identifies objects and picks out details visible on their surfaces, such as brand names, model numbers, barcodes and certification marks. It uses these details as clues for further searches and arranges what it finds into a map you can explore in any order.

There are three main parts to the interaction.

### 1. Photograph

First, you need to pick a photograph. It might show a single object or several. For each object it recognises, LookOut follows up on the clues it finds over several rounds of searching. A red dot marks each detail you can explore. You can start tracing the object’s history wherever something catches your eye.

![A photograph of a desk in LookOut, with red dots marking the details you can explore](lookout/en-1-photo.webp)

### 2. Map

Then, the information LookOut has gathered unfolds into a map with several layers of branching paths as you explore. At each node you uncover, the object tells you part of its story in the first person. You can check the sources and see where you might go next. Some trails take you surprisingly far. Others come to an abrupt end when there are no more records to follow. It feels a little like uncovering a map hidden in fog as you play a game.

![A partly explored map of a pouch of rolling tobacco, with several paths still in the fog](lookout/en-2-map.webp)

### 3. Collection

As you add more photographs, the objects you’ve explored and what you’ve learnt about them come together on a single map. You can return to Collection at any time to see the whole map or add another photo. Here you can see the object you’re exploring in a wider context. When paths from different objects lead to the same record, they meet on the map. Here you might spot an unexpected connection between two objects, and the connection itself is another kind of information that was hidden from view.

![A closer view of the Collection map, with BlackRock highlighted as a point where paths from different objects meet](lookout/en-3-collection-hover.webp)

The first public version includes 17 sample photographs. The paths you can explore are based on information gathered in advance using Claude Agent. You can explore them in English or Chinese. Here is the link to try it: [LookOut](https://chenyishu2024-stack.github.io/lookout/)

![The whole Collection map after exploring all 17 sample photographs](lookout/en-3-collection-all.webp)

## Research questions I’m developing through LookOut

### Playful interaction in data visualisation

I’m interested in how playful interaction might encourage people to follow their curiosity about everyday things. In data visualisation, I’m particularly interested in what happens when people have no clear idea of what to look up or where they want their exploration to take them. I want to find out which aspects of LookOut, if any, make the interaction feel playful, and how they might spark someone’s curiosity and keep them interested in exploring further. Here are a few possibilities I’d like to examine:

- **Progressive disclosure** — Revealing information a little at a time
- **Self-directed exploration** — Choosing which branch to follow
- **Uncertainty and anticipation** — Wondering what you might discover next
- **Serendipitous discovery** — Finding a connection between two seemingly unrelated things
- **Collecting** — Adding new photographs over time
- **Personal knowledge mapping** — Gradually building a map of your own

Therefore, one question I’d like to pursue is **how we might theorise and describe in concrete terms the design mechanisms through which playful interaction encourages curiosity-driven exploration, and how we might apply them to visualising information about everyday objects.**

### Non-linear human–AI interaction and agency in exploration

One design choice in LookOut that I want to highlight is how information is organised and presented non-linearly. Compared with sending a photograph to a conversational AI, directly asking “What is this?” and receiving a lengthy textual response, the non-linear approach to exploration adopted in LookOut aims to offer users greater agency and, in doing so, enable them to retrieve more diverse, more in-depth or perhaps more unexpected information. Conventional information retrieval usually requires you to know in advance what you want to ask. LookOut, on the other hand, might allow you to discover things you never knew you could be curious about until you encountered them. 

Moreover, even when looking at the same object, different people may be curious about entirely different aspects of it. When people use conversational AI to learn about an object, the model usually has to determine in advance what information to provide in a single response, in what order and at what level of detail. The resulting response does not always align with what the user is curious about. So in LookOut, I've tried to organise this information into a navigable space for exploration. Users can decide, according to their own interests, where to start, what to explore next, how far to go down a particular path and when to turn to another.

What I’d like to understand here is **whether non-linear human–AI interaction can give people more agency over their exploration, allowing AI-assisted exploration to follow their curiosity as it shifts.**

## A few observations from using LookOut


Some of the things I came across while exploring with LookOut took me quite by surprise:

Starting with a pack of Clairefontaine notebooks tucked under my laptop stand, for instance, I could follow a trail all the way to a paper mill’s environmental permit. That was how I came across Géorisques, a French website on natural and industrial risks. Interestingly, I could also get there from a packet of LU butter biscuits by following the records of the biscuit factory.

![Géorisques in the Collection, reached from both the Clairefontaine notebooks and the LU biscuits](lookout/en-4-georisques.webp)

I can hardly imagine what would have prompted me to look any of this up in the course of an ordinary day. It gradually occurred to me that part of what I enjoy about looking things up this way might be that I don’t have to know what I want to find out when I start. At each step, I only have to be a little curious about some detail in front of me to keep going. Along the way, I find myself wanting to know more about things that had never even crossed my mind.

On a recent trip, I noticed that whenever something unfamiliar caught my eye, I was more tempted to put it into LookOut and see what came up than to take a photo and ask an AI what it was. I wanted to see what else it was connected to. Seeing those connections laid out in front of me would give me a richer sense of where the object fits in.

Each time I add a new photo to LookOut, I also get the feeling that I’m collecting something. It makes me want to develop the prototype into a tool I could keep using and adding things to. Ideally, as the objects accumulate, I’d end up with an increasingly detailed map of information centred on my own everyday life. If LookOut became something anyone could use in their daily life, I imagine each person’s map would take on a character of its own, perhaps revealing interests they hadn’t quite noticed themselves.

## Future work and possibilities

Now, I’m still working on making the trails in LookOut more reliable. One difficulty is figuring out how much the public information available about a type of product can tell me about the particular object in front of me. I’m also working on ways to make it clear, as you explore, what remains uncertain and how far the available records can take you.

Through further design iterations and user studies, I’d like to see how different ways of revealing information, organising paths and collecting objects affect people’s curiosity, their sense of agency and their willingness to keep exploring. From these observations, I hope to identify specific design mechanisms that make the interaction playful. In the longer term, I wonder what might happen if LookOut became a personal tool we could return to and keep adding to over time. 

Could collecting and exploring the things around us, day after day, gradually give us another way of understanding the world we live in?