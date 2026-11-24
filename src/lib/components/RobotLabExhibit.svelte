<script lang="ts">
	/** Where the lab runs, and where its code lives. */
	const LAB_URL = 'https://thejanusstream.github.io/symbios-robot-lab';
	const SOURCE_URL = 'https://github.com/TheJanusStream/symbios-robot-lab';

	/** Whether the visitor asked their system for less motion. */
	function wantsLessMotion(): boolean {
		return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	/**
	 * The header's clip plays on its own; for a visitor who asked for less
	 * motion it stands still on its poster, with the player's controls to start
	 * it.
	 */
	function calmForReducedMotion(video: HTMLVideoElement) {
		if (wantsLessMotion()) {
			video.autoplay = false;
			video.pause();
			video.controls = true;
		}
	}

	/**
	 * A gallery clip loads nothing until it is on screen (preload="none" shows
	 * its poster), then plays while at least a quarter of it is in view and
	 * pauses when it leaves. A visitor who asked for less motion, or whose
	 * browser refuses to start it, gets the player's controls instead.
	 */
	function playWhenVisible(video: HTMLVideoElement) {
		if (wantsLessMotion()) {
			video.controls = true;
			return;
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					video.play().catch(() => {
						video.controls = true;
					});
				} else {
					video.pause();
				}
			},
			{ threshold: 0.25 }
		);
		observer.observe(video);
		return { destroy: () => observer.disconnect() };
	}

	const pillars = [
		{
			title: 'Bodies from a recipe',
			text: "Every robot grows from a short recipe, an L-system, that says where its trunk, legs and joints go. A child inherits its parents' recipes with small changes: longer legs, a knee in every leg, or a new pair of legs."
		},
		{
			title: 'Brains that learn to walk',
			text: 'A small neural network, evolved with NEAT or HyperNEAT, drives every joint. Nobody programs a gait: the robots that walk farthest become the parents of the next generation, and within a few dozen generations twitching turns into walking.'
		},
		{
			title: 'Evolution you can watch',
			text: 'Each generation, 64 robots get 15 seconds to show how far they can walk, right in your web browser. Click a robot to look inside it, keep the best in a hall of fame, race the generations side by side, or share a robot as a link.'
		}
	];

	/**
	 * What a visitor sees in the lab, shown: clips and stills captured from the
	 * lab itself, all in /robot-lab/. A clip is there twice, a VP9 WebM, which
	 * every browser plays, open-source builds without H.264 included, and an
	 * H.264 MP4 for the rest, with a poster of its first frame.
	 */
	type GalleryItem =
		| { kind: 'clip'; name: string; caption: string }
		| { kind: 'still'; name: string; caption: string; alt: string };

	const gallery: GalleryItem[] = [
		{
			kind: 'still',
			name: 'plans',
			caption:
				'Every run starts from three simple bodies: a skink, a scout with an eye on a stalk, and an eel.',
			alt: 'Three green robots on a grey floor: nearest the eel, low on short legs; in the middle the scout, an eye on a stalk on its head; farthest the skink, on four stiff legs'
		},
		{
			kind: 'clip',
			name: 'generation-0',
			caption:
				'Their first brains are random: in generation 0 the robots twitch, tip over and shuffle about.'
		},
		{
			kind: 'clip',
			name: 'generation-80',
			caption:
				'The best walkers become the parents of the next generation. Eighty generations later, most of the crowd walks.'
		},
		{
			kind: 'clip',
			name: 'champions',
			caption: 'Champions of three different runs. Nobody designed these gaits: each one evolved.'
		},
		{
			kind: 'still',
			name: 'inspector',
			caption:
				'Click a robot to follow it and look inside: its body, its brain, and what it senses as it walks.',
			alt: "The lab's control panel with its settings and a rising fitness curve beside an inspector window that lists a robot's joints, sensors and live brain inputs, the robot itself close up"
		},
		{
			kind: 'still',
			name: 'hall',
			caption:
				'The hall of fame keeps the best robots in your browser: watch them again, breed from them, share them as links, or race the generations side by side.',
			alt: 'The hall of fame window listing ten champions with Watch, Breed and Share buttons, and the race of generations, from generation 0 at 7.1 m to generation 80 at 48.2 m'
		}
	];
</script>

<section class="border-glow-teal relative overflow-hidden rounded-lg border bg-black/40">
	<!-- An evolved robot walking, with what the lab is and the way in -->
	<div class="relative">
		<video
			autoplay
			muted
			loop
			playsinline
			poster="/robot-lab/header-poster.webp"
			aria-label="A green four-legged robot, evolved in the lab, walking across a grey floor"
			use:calmForReducedMotion
			class="block aspect-video w-full object-cover"
		>
			<source src="/robot-lab/header.webm" type="video/webm" />
			<source src="/robot-lab/header.mp4" type="video/mp4" />
		</video>
		<!-- A fade into the page below, and a shade behind the words on the left:
		     both stop short of the robot, which walks on the right -->
		<div
			class="from-janus-bg pointer-events-none absolute inset-0 hidden bg-linear-to-t to-transparent to-40% md:block"
		></div>
		<div
			class="from-janus-bg/80 via-janus-bg/30 pointer-events-none absolute inset-0 hidden bg-linear-to-r via-45% to-transparent to-65% md:block"
		></div>
		<div class="p-6 md:absolute md:inset-x-0 md:bottom-0 md:p-10">
			<h2 class="mb-3 text-4xl md:text-6xl">Symbios Robot Lab</h2>
			<p class="font-sans text-xl text-gray-100 md:text-2xl">
				Robots that evolve their own bodies and brains.
			</p>
			<p class="mb-6 font-sans text-lg text-gray-300">
				Watch them learn to walk, generation by generation.
			</p>
			<div class="flex flex-wrap gap-3">
				<a
					href={LAB_URL}
					target="_blank"
					rel="external noopener noreferrer"
					class="bg-janus-amber hover:bg-janus-amber/80 border-janus-amber rounded border px-6 py-3 text-sm font-bold tracking-widest text-black uppercase transition-colors"
					>Open the lab</a
				>
				<a
					href={SOURCE_URL}
					target="_blank"
					rel="external noopener noreferrer"
					class="hover:bg-janus-teal/20 bg-janus-teal/10 text-janus-teal border-janus-teal rounded border px-6 py-3 text-sm tracking-widest uppercase transition-colors"
					>Source code</a
				>
			</div>
			<p class="mt-3 font-sans text-sm text-gray-400">
				Runs in your web browser. Nothing to install, no account needed.
			</p>
		</div>
	</div>

	<!-- What it is, in three parts -->
	<div class="grid gap-6 p-6 md:grid-cols-3 md:p-10">
		{#each pillars as pillar (pillar.title)}
			<div class="border-janus-teal/30 rounded border bg-black/40 p-5">
				<h3 class="text-janus-teal mb-3 text-xl">{pillar.title}</h3>
				<p class="font-sans leading-relaxed text-gray-300">{pillar.text}</p>
			</div>
		{/each}
	</div>

	<!-- What a visitor sees there, shown -->
	<div class="px-6 pb-10 md:px-10">
		<h3 class="text-janus-teal mb-4 text-2xl">What you will see</h3>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each gallery as item (item.name)}
				<figure>
					{#if item.kind === 'clip'}
						<video
							muted
							loop
							playsinline
							preload="none"
							poster="/robot-lab/{item.name}-poster.webp"
							aria-label={item.caption}
							use:playWhenVisible
							class="border-janus-slate/40 aspect-video w-full rounded border object-cover"
						>
							<source src="/robot-lab/{item.name}.webm" type="video/webm" />
							<source src="/robot-lab/{item.name}.mp4" type="video/mp4" />
						</video>
					{:else}
						<img
							src="/robot-lab/{item.name}.webp"
							alt={item.alt}
							width="960"
							height="540"
							loading="lazy"
							class="border-janus-slate/40 block aspect-video w-full rounded border object-cover"
						/>
					{/if}
					<figcaption class="mt-2 font-sans text-sm text-gray-400">{item.caption}</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>
