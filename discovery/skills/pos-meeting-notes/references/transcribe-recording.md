> Annex of `pos-meeting-notes`: transcribe a meeting recording when there is no transcript. Read in full before launching the transcription.

# Transcribe a recording on the machine (Whisper)

Transcription extensions miss calls or cap their volume. The recording is kept instead, and transcribed
on the machine with `faster-whisper` (CPU, int8), so the content stays confidential. The procedure was
validated after hours of debugging: don't rediscover its traps.

## Setup

The tool is a folder on the machine that runs it:

- `venv/`: Python + `faster-whisper` (CPU only)
- `transcribe.py`: reads `input/`, writes `.txt` and `.srt` to `output/`
- `input/`: drop the recording here
- `output/`: the `.txt`, the `.srt`, and `run.log` / `run.err`
- ffmpeg, installed on the machine

**Where it is installed is asked once.** Read section 4 of the Discovery pivot. When it is empty, ask
the owner (folder, Python of the virtual environment, ffmpeg folder when it is not on the PATH, system),
then write the answer into section 4 through a shown diff. Never assume a path.

**The script's contract** (for a machine that does not have it yet): `transcribe.py <recording>
<model> <language>`; the recording defaults to the most recent file of `input/`, the model to
`small`, the language to auto-detect. It loads `WhisperModel(<model>, device="cpu",
compute_type="int8")`, transcribes with `vad_filter=True` and `beam_size=5`, writes one line per
segment to `output/<stem>.txt` and the timestamps to `output/<stem>.srt`, and prints `Loading
model...`, `Transcribing...`, `Detected: <language> | duration: <s>`, a progress line `[X.X%]
HH:MM:SS  text` every 20 segments, then `Done.`.

**When the virtual environment is broken** (a new machine...): `pip install faster-whisper` in a new
venv, Python 3.11 or later. Not `openai-whisper`: too slow, out of memory with `medium` under 5 GB of
free RAM.

The procedure was validated on Windows; on another system, run the same steps with its equivalents.

## Checks before launching

1. **Free RAM:** `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1MB` is at least 5 GB for
   `small`, 6 GB for `medium`. Below that, ask the owner to close the browser and other apps. Otherwise
   the process is killed silently (exit 5, no error log).
2. **Free disk:** at least 2 GB on the system drive for the model cache (`small` = 461 MB, `medium` =
   1.5 GB).
3. **The recording in `input/`:** the owner copies it there.

## Model and language

| Model | Size | Peak RAM | Speed (CPU, int8) | When |
|---|---|---|---|---|
| `tiny` | 75 MB | ~0.7 GB | ~10x real time | test, very clear audio |
| `small` | 461 MB | ~2 GB | ~2x real time | **default**: clear speech |
| `medium` | 1.5 GB | ~5 GB | ~1x real time | strong accent |

**Language:** leave it unset (auto-detect) when unsure. A forced language the call was not in makes
Whisper write coherent, invented text: all the information is lost.

## Steps

1. **Ask the owner the language first** with `AskUserQuestion` (the call's language, another one,
   auto-detect). Never assume it from the contact's name.
2. **Confirm the checks:** free RAM, the recording in `input/`.
3. **Launch detached in the background** with `Start-Process` (not PowerShell's `*>`, which writes the
   log in UTF-16). `<folder>`, `<python>` and `<ffmpeg bin>` come from section 4 of the pivot:

```powershell
$env:PATH = "<ffmpeg bin>;$env:PATH"
$env:PYTHONIOENCODING = "utf-8"
$env:PYTHONUTF8 = "1"
$video = (Get-ChildItem "<folder>\input" -File | Sort-Object LastWriteTime -Descending | Select-Object -First 1).FullName
$p = Start-Process `
  -FilePath "<python>" `
  -ArgumentList "<folder>\transcribe.py","`"$video`"","small","<language>" `
  -WorkingDirectory "<folder>" `
  -RedirectStandardOutput "<folder>\output\run.log" `
  -RedirectStandardError "<folder>\output\run.err" `
  -PassThru -WindowStyle Hidden
"PID: $($p.Id)"
```

   For auto-detect, remove the last argument (`"<language>"`).

4. **Set a Monitor** with the estimated duration as its deadline (audio x 0.5 for `small`, x 1 for
   `medium`): it follows progress, failure and stall (rule 8).
5. **Check progress:** the end of `run.log` shows `[X.X%] HH:MM:SS  text`. A log that stops at `Loading
   model...` is out of memory: check the RAM.
6. **Spot-check the quality** on the first three lines of the `.txt`. Disjointed words or a wrong
   language: stop that process by its PID and relaunch with `medium` or another language.
7. **When `Done.` appears:** go back to the steps of `pos-meeting-notes` with the `.txt` produced.

## Known traps

- **Silent out of memory:** exit 5 with no message. Close apps or use a smaller model.
- **PowerShell `*>`:** a UTF-16 BOM file that cannot be read. Use `Start-Process
  -RedirectStandardOutput/Error`.
- **`$args` in PowerShell:** a reserved variable. In a wrapper script, use `$cliArgs`.
- **CJK or emoji in the help output:** Python on Windows with cp1252 crashes. Set
  `PYTHONIOENCODING=utf-8` and `PYTHONUTF8=1`.
- **Corrupted model:** `Loading model...` downloads everything again when the previous download was
  interrupted (SHA mismatch). Delete the model's folder in the Hugging Face cache and relaunch.

## The output

`output/<recording name>.txt` holds one line per segment; the `.srt` has the timestamps.

**No speakers:** `faster-whisper` does not tell who speaks. So:

- identify the speakers from context (questions versus answers, content, tone);
- say in the draft write-up that the speakers were inferred, so the owner validates them;
- if it becomes a recurring blocker, `whisperx` adds it (a free Hugging Face token and the acceptance of
  pyannote-audio), for about 10 more minutes of processing. Not by default.
