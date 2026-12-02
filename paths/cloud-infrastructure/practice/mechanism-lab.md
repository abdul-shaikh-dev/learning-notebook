# Optional mechanism lab

Read the worked lesson, then use this optional lab to try the mechanism yourself.

Requirements: Python 3.14 or later, and an existing Terraform 1.4 or later CLI.

From the extracted practice folder:

```
python terraform_plan_drill.py
```

Expected: four PASS plan lines, create/2, no-op/0, update/2 and delete-create/2. Only the first built-in local state is applied, and no cloud provider runs.

Read `terraform_plan_drill.py` to follow the order of the assertions. An assertion failure is evidence to investigate. It is not a reason to weaken the expected outcome. Use the changed case in the linked lesson to explain why the outcome follows.

## Cleanup and scope

The script creates its own fresh temporary folder, and removes it on exit. The built-in terraform_data has no external object to destroy. The script strips inherited TF_* CLI overrides. It never reads an existing workspace or uses a cloud provider. Only the create plan is applied. The changed plans are only inspected. The existing main.tf.json stays a separate training configuration. The Terraform CLI integration has not been run on the host where this was written, because the CLI is not installed there.

## Primary references

The mechanism documentation was checked on 2026-10-02. The run evidence is separate.

- https://developer.hashicorp.com/terraform/language/resources/terraform-data
- https://developer.hashicorp.com/terraform/cli/commands/plan
