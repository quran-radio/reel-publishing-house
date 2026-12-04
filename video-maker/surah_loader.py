import os
import subprocess
import sys

with open("./surah_selections.txt", "r+") as file:
    all_selections = file.readlines()
    if len(all_selections) == 0:
        sys.exit(0)
    first_selection = all_selections[0].strip().split(",")
    print(first_selection)
    surah = first_selection[0]
    start_verse = first_selection[1]
    end_verse = first_selection[2]
    with open(".env", "w") as dotenv_file:
        dotenv_file.write(f"surah={surah}\n")
        dotenv_file.write(f"start_verse={start_verse}\n")
        dotenv_file.write(f"end_verse={end_verse}\n")
    all_selections.pop(0)
    if len(all_selections) > 0:
        file.truncate(0)
        file.seek(0)
        file.writelines(all_selections)
    else:
        file.truncate(0)

subprocess.run(
    [
        "pnpm",
        "dev",
    ],
    check=True,
)
