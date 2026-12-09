# Peeker

How does a machine come to know a physical image? This is a first-person Research through Design (RtD) study. Starting from observations in my everyday image-making practice, I explore the often-overlooked role of a familiar yet unfamiliar technological object, a scanner, in my digitization tasks. I began by examining a common paradigm of image digitization, which I call reproduction-oriented digitization: how its treatment of faithful reproduction as the sole and ultimate goal makes the machine less noticeable. With the initial aim of peeking inside this “black box,” I built Peeker. Through playful interaction, I tried to create a spontaneous exploration of a scanner, and the active reflection on human–machine relationships in everyday life.

<section class="step">
<p class="step-no">Step 1</p>

## Where do digital images come from?

Image digitisation is everywhere, yet we rarely look at it. Faced with a scanner's confusing settings, most people simply press "auto", or take a photo with their phone instead. It is as if digital images were made by magic.

I became curious about how a machine comes to know a physical image, and started learning how scanners work, from the hardware up.

</section>

<section class="step">
<p class="step-no">Step 2</p>

## Reading around

A literature review: has anyone looked at this question before, and from which angles?

Some of what I read along the way is in my [Reading Notes](../reading/).

</section>

<section class="step">
<p class="step-no">Step 3</p>

## Scanning slowly

A first-person experiment. While scanning one of my paintings, I deliberately changed the parameters and tried different devices, to see how the machine's involvement leaves traces in the digitisation process.

![What the scanner decides before, during and after a scan](peeker/scan-experiment.webp)

- **Before the scan**, many choices are already made: photo mode, 24-bit, 300 dpi and JPEG are set before the user does anything, the preview is cropped automatically, and continuous auto exposure is switched on.
- **In the image**, the default settings cut away the edge of the sheet, re-read the colours and set the grain of the pigment.
- **Outside the image**, the file keeps its own decisions: bit depth, file format, and no record of the device or settings that made it.

</section>

<section class="step">
<p class="step-no">Step 4</p>

## Peeker v1

The first prototype is a companion window that sits next to the scanner interface.

![Peeker concept sketch](peeker/peeker-sketch.webp)

The scanning workflow is drawn as a series of rooms: Sampling, Geometry, Auto-exposure, Tone mapping, Quantisation, Encoding & compression, and Recording. Every parameter change appears as a note on the door of the matching room, and when you press Preview or Scan the rooms light up in order. A book grows as data piles up, and a waste-data basket collects what was discarded, so you can rebuild a new image from it.

### Architecture

![Peeker v1: system architecture and interface](peeker/v1-architecture.webp)

Peeker is made of two programs:

- **Observer** (Swift) runs in the background and records three kinds of input: parameter changes through the accessibility API, clicks through a global mouse listener, and changes to local files. It outputs a JSON event stream.
- **Peeker.app** (JavaScript) reads the event stream, renders it, and lets you interact with it.

</section>

<section class="step">
<p class="step-no">Step 5</p>

## What didn't work

I shared Peeker v1 with my partner, who, like me, used the scanner every day without knowing how it worked. My idealised design did not work as I had hoped. It showed me the asymmetry of information between designer and user, and a trap in my own perspective that I had not escaped even while being both.

<div class="side">
<img src="peeker/design-space-sketches.webp" alt="Design space sketches">
<div>

Looking back, v1 packed four separate intentions into one interface:

1. **Digital images as bytes**, shown through the book that grows and shrinks.
2. **The information machines keep from us**, shown through the discarded data in the waste basket.
3. **Agency and control**: automation hands all processing to the machine, and parameters only appear to give us a choice. Peeker v1 stayed a companion window, unable to touch the black box itself.
4. **The time of digitisation**: the machine has its own workflow, and an image depends on the hardware and the time it takes, not on the magic behind a Scan button.

I separated them into independent points of departure for the next version.

</div>
</div>

</section>

<section class="step">
<p class="step-no">Step 6</p>

## Peeker v2

v2 shifts from simulating and explaining how scanning works to using the actual data returned during a scan to make unconventional images. These images do not aim at faithful reproduction, so they stop being mere stand-ins for the original, and open up new ways of looking at a digital copy. Four tools turn the four intentions into concrete interactions:

![Peeker v2: four tools](peeker/v2-tools.webp)

- **Reading Scan**: the image comes back as a book of code, one page for every line the scanner reads. Open any page and read it back into an image.
- **Reverse Scan**: you only get what the scanner throws away along the way.
- **Random Scan**: the settings are drawn at random somewhere in the pipeline; you only see what comes out.
- **Timed Scan**: a clock runs while the scanner reads. Press Stop whenever you like, and you get only what it had read by then.

</section>

<section class="step now">
<p class="step-no">Step 7 · Now</p>

## Writing it up

I'm finishing a paper on Peeker for DIS. It documents the failure of v1 in detail, treats it as a source of knowledge in first-person design research, and develops the four tools of v2 into more general design strategies for supporting self-directed exploration of, and reflection on, everyday technological objects.

Next, I plan to put Peeker on GitHub.

</section>
