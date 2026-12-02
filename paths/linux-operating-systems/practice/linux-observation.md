# Optional real Linux observation sheet

On Windows, run the portable Python kit in PowerShell. If WSL is already installed, open your distribution from Start or run `wsl` in PowerShell. Then use its Linux Bash terminal for the commands below. You can check your existing distributions with `wsl --list --verbose`. These are not PowerShell snippets.

Use an **existing disposable Linux or WSL user environment**. Do not install or
enable services on the host for this lab. Bash commands do not run in PowerShell.
Record the distribution, the versions, the exact output and any commands that were not available.

```
uname -s
cat /etc/os-release
pwd
id
command -v python3
python3 --version
ps -p $$ -o pid,ppid,vsz,rss,comm
cat /proc/self/cgroup
ls -l /proc/self/ns
ss -ltn
systemctl --user --failed
```

Expected: the Linux identity, your own working directory, user and interpreter,
the values for the current shell process, and whatever namespace, cgroup and
listener observations are available. Exact numbers differ. systemctl may report
no user manager, which is a valid limit of the environment. ss may be missing.
Do not use sudo to force observations. Remove host and user details before you
share an incident record.

For practice with files and streams, create `notebook-lab` in your user working directory:

```
mkdir -p notebook-lab/input
cd notebook-lab
printf 'id,name
1,Asha
' > input/sample.csv
cp input/sample.csv backup.csv
chmod 600 backup.csv
ls -l backup.csv
printf 'INFO ready
ERROR invalid row
' | grep ERROR
```

Expected: a two-line CSV, a mode on backup.csv that lets only the owner read and
write, and one ERROR line. Inspect every target first. Keep all practice writes in
this folder. To clean up after you review your directory, remove only
`input/sample.csv` and `backup.csv`. Then remove the now-empty input directory and
notebook-lab with `rmdir`. Do not use recursive deletion. Do not end processes you
did not launch.

Portfolio questions:

- Does your working directory explain a relative-path error?
- Does each parent directory allow you to move through it?
- How does a namespace view differ from a resource budget?
- Beyond listening on a port, which observations prove an application is healthy?

This sheet was written and reviewed. You need to run the commands in your own
Linux environment before you claim evidence about the platform.

Optional setup reference: https://learn.microsoft.com/en-us/windows/wsl/install . The portable tests do not need it installed, and it was not installed in this task.
