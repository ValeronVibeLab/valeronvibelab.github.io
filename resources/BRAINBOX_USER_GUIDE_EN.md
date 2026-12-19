# BrainBox Core 0.5.0-beta — MUTAGEN

Intelligence evolves.

## First launch

1. Download the [Windows x64 ZIP](https://github.com/ValeronVibeLab/BrainBox/releases/download/v0.5.0-beta/BrainBox-Core-0.5.0-beta-win-x64.zip) and extract it fully.
2. Install [Microsoft Visual C++ 2015–2022 x64 Redistributable](https://aka.ms/vc14/vc_redist.x64.exe) if needed.
3. Run LunaLocalLlm.exe. Select your own GGUF and click Load. Keep all parts of a split model together.
4. Enter a message and click Send. Create a chat for a new conversation. History is stored locally.

## OpenAI API

Set the Windows user environment variable OPENAI_API_KEY to your own key and restart BrainBox. Select OpenAI API, refresh the model list and connect an available model. Requests go to the provider and are billed under its terms. Keep the key private.

## Development and context

Enable development mode, choose a workspace and keep access restricted to that folder. Review agent actions and use full access with care. Stop generation or a task using the button below the input. Context Inspector and monitoring show requests and operations. Diagnostics may contain private text.

Context size depends on available RAM. Tool compatibility depends on the model template. The public edition excludes voice features. Clean Windows installation and extended manual scenarios remain unverified.
