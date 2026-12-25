# Project Orfen 0.8.2-beta — METAMORPH

User guide · Windows x64

## 1. Getting started

1. [Download the Project Orfen ZIP](https://github.com/ValeronVibeLab/Orfen/releases/download/v0.8.2-beta/Orfen-0.8.2-beta-METAMORPH-Public-win-x64.zip).
2. Fully extract it to a normal folder such as `C:\Orfen`. Run `Orfen.exe` from that folder.
3. On first launch, read the component terms and accept them if you agree.
4. If the native engine requires the system component, install [Microsoft Visual C++ 2015–2022 x64 Redistributable](https://aka.ms/vc14/vc_redist.x64.exe).

Normal use does not require an installer, Python, the .NET SDK, Git, or CUDA Toolkit. Download GGUF models separately. Local generation in this build uses CPU and system RAM.

## 2. Connecting models

### Local GGUF

1. Choose a model on the [Downloads page](https://valeronvibelab.github.io/#downloads), considering available RAM, context size, and other running applications.
2. Download the GGUF. For a split model, place all parts in the same folder.
3. Select **Local GGUF** as the source, choose the model file, and click **Load**. Wait for the ready state.
4. Unload the current model before switching. If memory is insufficient, reduce the context size or choose a smaller model.

Local generation works offline after loading.

### OpenAI API

1. Create a key on the [OpenAI API keys page](https://platform.openai.com/api-keys). Store it securely and keep it out of chats. API usage is billed separately from ChatGPT subscriptions.
2. Close Orfen. Press **Win + R**, enter `sysdm.cpl`, and open **Advanced → Environment Variables…**. Create a user variable named `OPENAI_API_KEY` with the complete key as its value.
3. Restart Orfen. If it cannot see the variable, also restart the application you launch it from.
4. Select **OpenAI API**, click **Refresh models**, choose an available model, and click **Connect API**. Use **Disconnect API** to end the connection.

Cloud generation requires internet access. Model availability and charges depend on your API account.

## 3. Working with chats

Create a separate chat for a new task. Enter a message and click **Send**. Use **Stop response** to interrupt generation.

Use **Instructions** to set general rules. You can also set instructions for an individual chat. Keep keys and passwords out of them.

## 4. Model settings

Open **Model settings** when the model is available for configuration. Generation parameters affect responses. Available fields depend on the source and model. Reasoning effort can be selected for supported cloud models.

Factory values provide the starting configuration. User settings may differ. Choose values for your task and model limits, changing them gradually.

## 5. Development mode

Enable **Development mode** and select a working folder. Review model actions in the Development log. Check actual file changes and command results.

**Run without confirmation** removes confirmation for launching programs through the tool. Use it only for trusted tasks. Development mode is not an isolated sandbox. Back up important files before working.

## 6. Context management

Open **Settings** to configure context, memory and agent options in the unified panel. Initial and periodic analysis are configured separately. The periodic interval applies when periodic analysis is enabled.

Automatic context selection considers available resources. For manual selection, consider model size, context window, and free RAM. Settings and recommendations depend on your computer's configuration.

## 7. Context Inspector

Enable **Context Inspector** in **Settings** when you need to inspect request composition. Open **Requests and responses** to review available diagnostics. Context Inspector saves requests and responses in the diagnostic archive.

Diagnostic records can contain project text. Check them for secrets before sharing.

## 8. Monitoring

Open **Monitoring**. **Live** shows current resources and request metrics, including generation speed and context use when measurements are available. **Archive** lets you review saved reports.

A dash indicates an unavailable measurement. The metrics available depend on the model source.

## METAMORPH 0.8.1-beta

Formatted Markdown streams with tables, links and code syntax highlighting. Regular chat supports conversation search, Markdown export, editing a user message, regenerating and deleting. Joint conversations support model participation and ordering. Settings, monitoring and logs open in the chat area; context and memory tabs expose their respective components. Corrective update 0.8.1 prevents repeated streaming text and Markdown rebuilds and keeps the final message height aligned with the streamed display. Public builds validate and isolate the pinned runtime. Public excludes voice features; models are distributed separately.

## 9. User data

The standard Public profile is stored in `%LocalAppData%\Orfen.Public`. If `portable-profile.enabled` is next to the application, the profile uses `Profile\Orfen.Public` beside it. When the new profile is absent, the application may migrate compatible data from a legacy profile.

Back up your profile and working projects before updating. Extract a new version into a separate folder. Keep your OpenAI key separate from chats and diagnostic archives.

## 10. Troubleshooting

- If a model fails to load, check all GGUF parts, free RAM, and the Visual C++ system component.
- If OpenAI API fails to connect, check `OPENAI_API_KEY`, restart the application, and verify internet access and model availability.
- If memory is insufficient, reduce the context size or choose a smaller model.
- If the problem persists, check the [release page](https://github.com/ValeronVibeLab/Orfen/releases/tag/v0.8.2-beta) and [report an issue](https://github.com/ValeronVibeLab/Orfen/issues/new). Include the version, steps, and error text without keys or private data.
## METAMORPH 0.8.2-beta

The Development panel shows the current and next model, phase and turn duration. Its layout adapts to available width; duplicate context and speed metrics were removed. The Copy menu moved beside Events with all four actions preserved.
