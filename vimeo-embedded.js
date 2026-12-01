class VimeoEmbed {
	// required: an id for this behavior, will be displayed in the logs
	// when the behavior is run.
	static id = "vimeo-embedded";
	static runInIframe = true;

	// required: a function that checks if a behavior should be run
	// for a given page.
	// This function can check the DOM / window.location to determine
	// what page it is on. The first behavior that returns 'true'
	// for a given page is used on that page.
	static isMatch() {
		// disabled for now
		return window.location.href.match(/^https?:\/\/([a-zA-Z0-9-]+\.)?vimeo\.com/)[0] !== null
		//return window.location.hostname === "player.vimeo.com"
	}

	// required: typically should be left as-is.
	// must return an object, with optional fields:

	//   state: passes fixed state to behavior context (ctx)
	//   opts: passes options to behavior context (ctx). this may be
	// useful when injecting behaviors directly into the browser, and
	// provides a basis for passing options to custom behaviors from
	// browsertrix and archiveweb.page in the future.
	static init() {
		return {
			state: { comments: 0 },
			opts: { breadth: Symbol("BREADTH_ALL") },
		};
	}

	//onLoad
	static onPageInit() {

	}

	//isPageLoaded
	async awaitPageLoad(ctx) {

	}


	/*
	<button class="Button_module_button__61be5b9c shared_module_focusable__29a0c6d5 Button_module_icon__61be5b9c exclude-global-button-styles Tooltip_module_tooltipContainer__b2bc4d16 PlayButton_module_playButton__d6312f47 shared_module_focusable__29a0c6d5" type="button" tabindex="0" data-play-button="true" aria-labelledby="play-button-tooltip" data-touch-device="false"><svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" data-play-icon="true" class="PlayButton_module_playIcon__d6312f47"><path d="M19 12C19 12.3557 18.8111 12.6846 18.5039 12.8638L6.50387 19.8638C6.19458 20.0442 5.81243 20.0455 5.50194 19.8671C5.19145 19.6888 5 19.3581 5 19L5 5C5 4.64193 5.19145 4.3112 5.50194 4.13286C5.81243 3.95452 6.19458 3.9558 6.50387 4.13622L18.5039 11.1362C18.8111 11.3154 19 11.6443 19 12Z" class="fill"></path></svg><span class="Button_module_buttonChildren__61be5b9c"><span id="play-button-tooltip" style="opacity: 0; left: calc(50% + 0px); right: auto; overflow: hidden; pointer-events: none;" class="Tooltip_module_tooltip__b2bc4d16 Tooltip_module_playTooltip__b2bc4d16 " aria-hidden="true">Play</span></span></button>
	<div class="ProgressBar_module_progressBarContainer__20d7fbb1"><div class="vp-progress ProgressBar_module_progressBar__20d7fbb1" data-progress-bar="true" role="presentation"><div class="FocusTarget_module_focusTarget__abd564d5 shared_module_focusable__29a0c6d5" role="slider" aria-label="Progress Bar" aria-valuemin="0" aria-valuemax="404" aria-valuenow="2" aria-valuetext="00:02 of 06:44" tabindex="0" data-progress-bar-focus-target="true"></div><div class="ChapterSegments_module_chapterSegmentsWrapper__426e8ff1"><div class="ChapterSegment_module_chapterWrapper__33ca9410" style="width: calc(100% - 0px);"><div class="ChapterSegment_module_chapter__33ca9410"><div class="LoadedBar_module_loaded__3d837846 ChapterSegment_module_segmentBar__33ca9410" style="width: 6%;" data-progress-bar-loaded="true"></div><div class="PlayedBar_module_played__38fb8087 ChapterSegment_module_segmentBar__33ca9410" style="width: 0.524902%;" data-progress-bar-played="true"></div></div></div></div><div class="ThumbnailPreview_module_thumbnailPreview__0cb46f3c" role="presentation" aria-hidden="true" style="opacity: 0; left: 8%; max-width: 160px; overflow: hidden; pointer-events: none;"><div class="thumb ThumbnailPreview_module_thumbnailPreviewImage__0cb46f3c" style="width: 160px; height: 90.1409px; background-image: url(&quot;https://videoapi-sprites.vimeocdn.com/video-sprites/image/f7496133-57a1-47a6-9092-36f287b066ae.0.webp?ClientID=sulu&amp;Expires=1796227623&amp;Signature=24973ed66a3d091abe9b14ccc8358d62cba128c1&quot;); background-size: 1600px 1081.69px; background-position: 0px -90.1409px;"></div><div class="ThumbnailPreview_module_thumbnailPreviewText__0cb46f3c"><span class="ThumbnailPreview_module_time__0cb46f3c">00:32</span></div></div><div class="Timecode_module_timecodeContainer__0e71c943" role="presentation" style="left: 0.524902%;" aria-hidden="true" data-progress-bar-timecode-container="true"><div class="Timecode_module_timecode__0e71c943 " data-progress-bar-timecode="true">00:02</div></div></div></div>
	<div class="ControlBarButton_module_controlBarButtonContainer__9f6f2536"><button class="Button_module_button__61be5b9c shared_module_focusable__29a0c6d5 Button_module_icon__61be5b9c exclude-global-button-styles Tooltip_module_tooltipContainer__b2bc4d16 ControlBarButton_module_controlBarButton__9f6f2536 shared_module_focusable__29a0c6d5 vp-prefs PrefsButton_module_prefsButton__c0bd4f7c" type="button" tabindex="0" id="prefs-control-bar-button" aria-expanded="false" aria-haspopup="true" data-prefs-button="true" aria-labelledby="prefs-control-bar-button-tooltip" data-touch-device="false"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="PrefsButton_module_gearIcon__c0bd4f7c"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.16668 1.66699C8.2462 1.66699 7.50001 2.41318 7.50001 3.33366V4.72835C7.21484 4.86382 6.94241 5.02175 6.68499 5.19984L5.46953 4.4981C4.68103 4.04285 3.66009 4.31415 3.20034 5.11047L2.36526 6.55686C1.90707 7.35046 2.17605 8.3701 2.96953 8.82822L4.18535 9.53017C4.17298 9.68526 4.16668 9.84206 4.16668 10.0003C4.16668 10.1586 4.17298 10.3154 4.18535 10.4705L2.96953 11.1724C2.17605 11.6306 1.90707 12.6502 2.36526 13.4438L3.20034 14.8902C3.66009 15.6865 4.68103 15.9578 5.46953 15.5026L6.685 14.8008C6.94241 14.9789 7.21484 15.1368 7.50001 15.2723V16.667C7.50001 17.5875 8.2462 18.3337 9.16668 18.3337H10.8333C11.7538 18.3337 12.5 17.5875 12.5 16.667V15.2723C12.7851 15.1369 13.0574 14.979 13.3147 14.801L14.5298 15.5026C15.3183 15.9578 16.3393 15.6865 16.799 14.8902L17.6341 13.4438C18.0923 12.6502 17.8233 11.6306 17.0298 11.1724L15.8146 10.4708C15.827 10.3156 15.8333 10.1587 15.8333 10.0003C15.8333 9.84193 15.827 9.68501 15.8146 9.52981L17.0298 8.82822C17.8233 8.3701 18.0923 7.35046 17.6341 6.55686L16.799 5.11047C16.3393 4.31415 15.3183 4.04285 14.5298 4.4981L13.3147 5.19963C13.0574 5.02162 12.7851 4.86377 12.5 4.72835V3.33366C12.5 2.41318 11.7538 1.66699 10.8333 1.66699H9.16668ZM12.5 10.0003C12.5 11.381 11.3807 12.5003 10 12.5003C8.6193 12.5003 7.50001 11.381 7.50001 10.0003C7.50001 8.61961 8.6193 7.50033 10 7.50033C11.3807 7.50033 12.5 8.61961 12.5 10.0003Z"></path></svg><span class="Button_module_buttonChildren__61be5b9c ControlBarButton_module_controlBarButtonChildren__9f6f2536"><span id="prefs-control-bar-button-tooltip" style="overflow: hidden; opacity: 0; pointer-events: none; left: 50%; right: auto;" class="Tooltip_module_tooltip__b2bc4d16 ControlBarButton_module_controlBarButtonTooltip__9f6f2536" aria-hidden="true">Settings</span></span></button></div>
	
	.PlayButton_module_playButton__d6312f47 aria-labelledby="play-button-tooltip"
	#speed-control-bar-button
	#transcript-control-bar-button
	#prefs-control-bar-button
	|> <div class="PopoverMenu_module_menuPanel__9ead6f2c" role="menu" aria-label="Settings">
	
	*/

	static async clickPlayButton(ctx) {
		const playButton = document.querySelector("button[data-play-button]");
		if (playButton instanceof HTMLElement) {
			playButton.click();
			ctx.log("Play button clicked.");
		} else {
			ctx.log("Play button not found or not an HTMLElement.");
		}
	}
	static async stopVideo(ctx) {
		const videoElement = document.querySelector("video");
		if (videoElement) {
			videoElement.pause();  // Pause the video
			ctx.log("Video stopped.");
		} else {
			console.warn("Video element not found.");
			ctx.log("Video element not found.");
		}
	}

	static async readPlayerConfig(ctx) {
		let playerUrls = [];
		let m3u8_url = null;
		let player_json = null;
		let fresnel_player_stats = null;
		let session_id = null;
		const scriptTags = document.querySelectorAll('script');
		ctx.log(`script tags: ${scriptTags}`);
		for (let script of scriptTags) {
			const scriptContent = script.innerHTML;

			if (scriptContent && scriptContent.startsWith('window.playerConfig = {"cdn_url":')) {
				console.log("windows.playerConfig found");
				ctx.log(`windows.playerConfig found`);
				console.log("script content:", scriptContent);
				ctx.log(`script content: ${scriptContent}`);

				const regex = /window\.playerConfig\s*=\s*(\{.*\})/;
				const match = scriptContent.match(regex);
				//console.log("match:", match);
				//ctx.log(`match: ${match}`);

				function extractUrls(obj, collected = []) {
					for (const key in obj) {
						if (!obj.hasOwnProperty(key)) continue;
						const value = obj[key];

						if (typeof value === 'string' && value.startsWith('http')) {
							collected.push(value);
						} else if (typeof value === 'object' && value !== null) {
							extractUrls(value, collected);
						}
					}
					return collected;
				}

				if (match && match[1]) {
					try {
						const playerConfig = JSON.parse(match[1]);
						ctx.log(`playerConfig: ${JSON.stringify(playerConfig, null, 2)}`);

						// Check if playerConfig has 'request' and 'urls'
						if (playerConfig && playerConfig.request && playerConfig.request.urls) {
							const request_urls = playerConfig.request.urls;

							// Recursively extract all URLs
							playerUrls = extractUrls(request_urls);
							ctx.log(`Extracted URLs:\n${playerUrls.join('\n')}`);
						} else {
							ctx.log("No 'request.urls' found in the playerConfig.")
						}

						if (
							playerConfig &&
							playerConfig.request &&
							playerConfig.request.files &&
							playerConfig.request.files.hls &&
							playerConfig.request.files.hls.cdns &&
							playerConfig.request.files.hls.cdns.akfire_interconnect_quic &&
							playerConfig.request.files.hls.cdns.akfire_interconnect_quic.url
						) {
							m3u8_url = playerConfig.request.files.hls.cdns.akfire_interconnect_quic.url;
							ctx.log(`Extracted HLS URL: ${m3u8_url}`);
						} else {
							ctx.log("No 'akfire_interconnect_quic.url' found in the playerConfig.");
						}

						if (
							playerConfig &&
							playerConfig.request &&
							playerConfig.request.files &&
							playerConfig.request.files.dash &&
							playerConfig.request.files.dash.cdns &&
							playerConfig.request.files.dash.cdns.akfire_interconnect_quic &&
							playerConfig.request.files.dash.cdns.akfire_interconnect_quic.avc_url
						) {
							player_json = playerConfig.request.files.dash.cdns.akfire_interconnect_quic.avc_url;
							ctx.log(`Extracted player_json URL: ${player_json}`);
						} else {
							ctx.log("No 'player_json' found in the playerConfig.");
						}

						if (
							playerConfig &&
							playerConfig.request &&
							playerConfig.request.urls &&
							playerConfig.request.urls.fresnel
						) {
							fresnel_player_stats = playerConfig.request.urls.fresnel;
							ctx.log(`Extracted fresnel_player_stats URL: ${fresnel_player_stats}`);
						} else {
							ctx.log("No fresnel_player_stats found in the playerConfig.");
						}

						session_id = playerConfig.request.session;

					} catch (error) {
						ctx.log("Error parsing playerConfig:", error);
					}
				}
			}
		}

		return { playerUrls, m3u8_url, player_json, fresnel_player_stats, session_id };  // Return empty array if no config found
	}

	static async requestAllUrls(fresnel_player_stats_session_id, playerurls, videoUrls, audioUrls, ctx) {
		const allUrls = [
			...fresnel_player_stats_session_id,
			...playerurls,
			...videoUrls,
			...audioUrls,
		];

		if (allUrls.length === 0) {
			ctx.log("No URLs to request.");
			return;
		}

		ctx.log(`Total URLs to request: ${allUrls.length}`);

		const headers = {
			"User-Agent":
				"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
			Accept: "*/*",
			"Accept-Language": "en,de;q=0.7,en-US;q=0.3",
			Origin: "https://player.vimeo.com",
			DNT: "1",
			Referer: "https://player.vimeo.com",
		};

		const failedUrls = [];

		const CONCURRENCY = 5;
		let index = 0;

		async function worker() {
			while (index < allUrls.length) {
				const url = allUrls[index++];
				let attempts = 0;
				let success = false;

				while (attempts < 3 && !success) {
					try {
						const response = await fetch(url, { headers });
						if (response.ok) {
							ctx.log(`Successfully requested: ${url}`);
							success = true;
						} else {
							ctx.log(`Request failed for ${url}. Status: ${response.status}`);
						}
					} catch (e) {
						ctx.log(`Fetch error for ${url}: ${e}`);
					}

					attempts++;
					if (!success) {
						ctx.log(`Retrying ${url} (${attempts}/3)`);
						await new Promise((r) => setTimeout(r, 2000));
					}
				}

				if (!success) {
					failedUrls.push(url);
				}

				await new Promise((r) => setTimeout(r, 200)); // slight delay between requests
			}
		}

		// Launch up to CONCURRENCY parallel workers
		const workers = Array.from({ length: CONCURRENCY }, () => worker());
		await Promise.all(workers);

		ctx.log(`Failed URLs: ${failedUrls.length}`);
	}

	async *run(ctx) {
		const {
			scrollAndClick,
			sleep,
			waitUntil,
			waitUntilNode,
			xpathNode,
			xpathNodes,
			iterChildElem,
			iterChildMatches,
			isInViewport,
			scrollToOffset,
			scrollIntoView,
			getState,
			addLink,
			assertContentValid,
		} = ctx.Lib;

		yield getState(ctx, "starting vimeo extraction", window.location.href);

		const player_config = window.playerConfig
		if (player_config == null) {
			yield getState(ctx, "couldn't find `window.playerConfig`")
			yield getState(ctx, "aborting extraction")
			return;
		}

		const hls_url = player_config.request?.files?.hls?.cdns?.akfire_interconnect_quic?.url
		const playlist_json = player_config.request?.files?.dash?.cdns?.akfire_interconnect_quic?.avc_url
		if (playlist_json == null) {
			ctx.log("there was no playlist")
			return;
		}
		yield getState(ctx, "raw playlist",playlist_json)
		try {
			const playlist = JSON.parse(playlist_json)
			const video = playlist.video[0]
			const audio = playlist.audio[0]
			yield getState(ctx, "found video",video.width, video.height,video.id,video.duration,video.init_segment)
			yield getState(ctx, "found audio",audio.id, audio.bitrate,audio.duration,audio.init_segment)
		} catch (e) {
			yield getState(ctx,"failed parsing the playlist",e)
			return;
		}
		yield getState(ctx, "vimeo extraction finished");
	}
}