# Cloud practice: this kit creates no resources

Extract all the flat files together. The offline baseline needs only Python 3.14 or later. It needs no pip packages, network, Azure identity, Terraform or billing account.

```text
python --version
python infra_lab.py
python -m unittest -v test_infra_lab.py
```

The demo should show two create operations, two no-op rechecks, fictional_cost_units=24 and network_calls=0. The suite should show 13 passing tests. The prices are made-up units for arithmetic, not current Azure rates. The planner models an inventory and a policy. It is not Terraform, a cloud SDK, a deployment engine or an Azure authorization system. Its replace rule is a teaching rule, and must not be applied to every provider property.

## Optional provider schema check (no apply)

This needs Terraform >=1.6 and <2, plus internet access or an approved provider mirror. Create a separate empty folder, copy ONLY main.tf.json into it, and run:

```text
terraform version
terraform init -backend=false
terraform validate
```

init downloads the compatible AzureRM provider (~>4.0). It does not create cloud resources. validate checks the configuration against the provider schema. It does not show account permissions, whether a name is free, networking, cost or a successful deployment. Record the real versions. Keep the .terraform.lock.hcl it generates privately, or in your own project if that suits. These commands were not part of the local Python run evidence, unless a separate run is recorded. A valid result is expected, but it is not claimed here without that run against the provider.

The template is a minimal Azure resource group plus a storage account. It turns off public networking, shared keys and anonymous nested items. It includes NO private endpoint, DNS, application compute, container or runtime identity. So, on purpose, it is NOT a complete backend that an application can reach. It grants no real roles and includes no credentials. Any plan or apply you choose to run needs explicit subscription_id, storage_name (unique across Azure) and expires inputs. An expires tag does not delete anything automatically. LRS is local redundancy, not recovery across regions. Private networking and identity integration are extensions for the learner, and each needs its own review of cost and security.

## Optional real deployment: a separate decision, not an automated exercise

Use only a throwaway subscription or resource group that you own. Never use shared work infrastructure. Before ANY plan or apply, confirm:

- the tenant and subscription
- that the services are available in the region
- current storage and transaction costs
- an identity with the least privilege it needs
- data retention
- who owns cleanup

Read the current Azure and HashiCorp docs. No supplied script calls Azure or applies cloud resources. The optional terraform_plan_drill.py applies only the built-in terraform_data, in its own throwaway local state folder. Budget alerts are not spending caps. Terraform plan may query cloud APIs. Applying this template would create real storage that you pay for, and must not be called an offline check.

If you choose real provisioning yourself, review every planned operation. Record the real state and cloud results, and protect state and plan artifacts. Before cleanup, review terraform plan -destroy against the exact isolated scope. Keep only the made-up data you need, then run terraform destroy on purpose. Check that the resources, and any related objects created outside Terraform, are gone. Allow for soft deletion and for cost reports that arrive late. Do not delete a group that contains anything you did not create for this lab.

## Cleanup and confidentiality

The offline scripts change only copied inventories in memory, and leave no resource or state files. When you finish, check that the optional validation folder you created holds no data you need, then remove it. Do not commit .terraform/, *.tfstate*, saved plans, credentials or provider login caches. The kit supplies no secrets.

## Optional mechanism extension

See [mechanism-lab.md](mechanism-lab.md) for `terraform_plan_drill.py`. It prints four PASS plan lines: create/2, no-op/0, update/2 and delete-create/2. Only the first built-in local state is applied, and no cloud provider runs.

Requirements: Python 3.14 or later, and an existing Terraform 1.4 or later CLI.
