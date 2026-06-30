import json
import re
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'Backend.settings')
django.setup()

content = open('frontend/src/assets/components/Context.jsx').read()
start = content.find('const options = [') + 16
end = content.find('];', start) + 1
options_str = content[start:end]
options = [re.sub(r'[^a-zA-Z0-9_]', '', x.replace('\"', '').strip().replace(' ', '_').lower()) for x in options_str.split(',')]
options = [x for x in options if x]

from Accounts.models import SymptomsDisease
fields = [f.name.lower().replace('_', '') for f in SymptomsDisease._meta.get_fields() if f.name not in ('id', 'prognosis')]
options_clean = [o.replace('_', '') for o in options]

print('Options:', len(options_clean))
print('Fields:', len(fields))

for o in options_clean:
    if o not in fields:
        print('Missing in model:', o)
