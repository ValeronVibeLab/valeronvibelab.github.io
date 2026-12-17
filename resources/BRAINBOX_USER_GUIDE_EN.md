# BrainBox Core 0.4.2-beta — setup and user guide

The modular agent uses Full History and 26 development tools. Initial and periodic analysis are off for new installations. The analysis interval is 10 tool groups. Task observation and truncated tool-call recovery are off. Evidence observation and Context Inspector are on. Default context is 32768 tokens, maximum response 5280, temperature 0.7, Top P 0.95, Top K 40, Min P 0.05, repeat penalty 1.0, batch 2048, and microbatch 512. The agent iteration limit is 0 and task time limit is 1800 seconds. Full system access is off. Users select a model and workspace. The archive contains no personal paths, chats, keys, memory or logs.


BrainBox supports local GGUF models and OpenAI API models. It is a portable Windows x64 application; no installer is needed. In this release, local language models use the **CPU and system RAM**, without GPU acceleration. OpenAI API requires internet access, your own key, and separate API billing under OpenAI's terms.

## 1. First launch

1. [Download the BrainBox Core ZIP](https://github.com/ValeronVibeLab/BrainBox/releases/download/v0.4.2-beta/BrainBox-Core-0.4.2-beta-win-x64.zip).
2. Fully extract it to a normal folder such as `C:\BrainBox`. Do not launch it from inside the ZIP viewer.
3. Run `LunaLocalLlm.exe` from the extracted folder.
4. On first launch, read the component terms shown by the app and accept them if you agree.
5. If voice features report that Microsoft Visual C++ Redistributable x64 is missing, install [Microsoft's official package](https://aka.ms/vc14/vc_redist.x64.exe), version 14.40.33810 or newer. Text chat can remain available without the voice runtime.

You do not need to install Python, the .NET SDK, Git, or CUDA Toolkit for normal use. Language GGUF models are not bundled.

## 2. Local GGUF model

1. Choose a model according to **system RAM** on the [Downloads page](https://valeronvibelab.github.io/#downloads). GPU video memory cannot make up for insufficient RAM in this release. Memory use also depends on context size and other applications.
2. Download its GGUF file; if a model is split, keep every part in the same folder. The recommended files have not each been tested with the bundled llama.cpp.
3. In BrainBox, choose **Local GGUF** as the source, select the model file on your computer, and press **Load**.
4. Wait for the ready state. Type a message in the chat box and press **Send**.
5. Unload the current model before selecting another. If memory is insufficient, reduce context size or choose a smaller model.

After loading, local generation does not require internet access.

## 3. OpenAI API connection

Create a key on [OpenAI's API keys page](https://platform.openai.com/api-keys). ChatGPT subscriptions and OpenAI API usage are billed separately. The complete secret key is only shown when you create it, so store it securely. **Do not paste the key into a chat or share it with anyone.**

### Set the key in Windows

1. Close BrainBox.
2. Press **Win + R**, enter `sysdm.cpl`, and press Enter.
3. Open **Advanced** → **Environment Variables…**.
4. Under **User variables**, click **New…**. Set the variable name to `OPENAI_API_KEY` and its value to your complete secret API key. Confirm with **OK**.
5. Start BrainBox again. BrainBox reads the environment variable and does not store the key in its own settings.

If BrainBox was already open, close it completely and restart it. You may also need to restart the program from which you launch BrainBox so it receives the updated environment.

### Connect a model in BrainBox

1. Select **OpenAI API** in the **Source** field.
2. Click **Refresh models**. BrainBox requests the list of GPT models available to your key.
3. Select a model from the list.
4. Click **Connect API** and wait for the ready state. You can now send messages normally.
5. Click **Disconnect API** when you want to end the connection.

If the list is empty or the connection is refused, check the variable name, restart BrainBox, verify internet access, and check model access on your API account. Review charges and limits in your OpenAI dashboard. Token counts displayed by BrainBox are not monetary prices.

## 4. Chats, instructions, and development mode

- Create a separate chat for a new task. Chat history and settings are stored on your PC under `%LocalAppData%\LunaLocalLlm`.
- Set general rules in **Instructions**. You can also add chat-specific instructions. Do not put secrets in them.
- For file work, enable **Development mode** and select your project folder. Review model operations in the Development log. Check the actual files: a model's text response alone does not prove a file changed.
- Running a program through a tool normally asks for confirmation. **Full access** removes that confirmation; use it only for trusted tasks. Development mode is not an isolated sandbox. Back up important files.
- Use **Stop response** to interrupt current generation.

## 5. Voice features

Select your microphone and playback device in settings. Whisper transcribes speech locally; Piper speaks responses using the Lira voice. **Start conversation** begins the automatic voice cycle; **End conversation** stops it. With OpenAI API, message text goes to the cloud even when transcription and speech synthesis run locally. Check Windows microphone permission and keep speakers away from the microphone to reduce feedback.

## 6. Updates and help

Back up important user data and projects before replacing a version. Extract a new version into a separate folder; do not copy models, keys, or chats into it unless needed. If something fails, check the [release page](https://github.com/ValeronVibeLab/BrainBox/releases/tag/v0.4.2-beta) and [report an issue](https://github.com/ValeronVibeLab/BrainBox/issues/new). Include the version, steps, and error text without keys or private data.

This is an experimental beta release. Redistribution rights for the included Lira voice model remain unconfirmed.


## Modular memory

Enable Development mode and open Memory Modules. Choose the context strategy and configure history, working memory and analysis modules. Full history and initial analysis are enabled by default. Context Inspector and periodic analysis are off by default. Project and Tools sections are enabled.

Enable periodic analysis when needed and set the interval in the panel. Context Inspector lets you examine saved model requests. Diagnostic data may include project contents; check archives for secrets before sharing. Reset restores factory module settings.

In one experiment Qwen3-30B-A3B-Instruct-2507 Q4_K_M on CPU with 64 GB RAM prepared a Python environment, created and ran a graphical game, and wrote documentation. A single result does not guarantee success on other tasks.

## Changes and checks in 0.4.2-beta

This release adds configurable memory and analysis modules and persists window and panel layout. Development mode validates tool arguments and displays operation results. Whisper handles speech recognition and Piper/Lira handles synthesis.

To inspect memory requests, enable Context Inspector in Memory Modules, run a request and open the diagnostic archive. Requests may contain project code and data. Disable the inspector when it is no longer needed.

All 53 core checks passed. The Context Inspector suite also checked HTTP snapshot fidelity, full history, memory review boundaries and virtual environment exclusion. Some tests use simulated model responses. Individual Qwen experiments do not guarantee success on every task.
