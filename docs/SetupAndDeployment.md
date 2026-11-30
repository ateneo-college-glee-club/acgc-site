## So I had to read a lot of stuff in order to get this done
And basically here's the gist:

- Framework: Astro
- CMS (Content Management System): Decap CMS
- Deployment: Netlify
- OAuth: Github

### So this is how it works and connects together:

**Astro**
Astro is the framework im using to actually build the app.
The main feature that I like with it is the use of islands and components when doing static sites.
If this was just normal html css js then it will be much more complicated.
Astro is what I used to alleviate this problem.

**Decap CMS**
So Decap CMS is a Content Management System that allows for you to just edit json files and then get the data from there. Then it also has the feature of an admin panel from the site itself so anyone who can be authenticated can add and edit information about the site.
It's really cool and absolutely what is needed for ACGC considering everytime we have an engagement we also would like to show it in the website. It's future-proof because as we rack up more engagements, this website will be filled to the brim with stuff.
- https://decapcms.org/docs/intro/
- https://docs.astro.build/en/guides/cms/decap-cms/#usage
- https://decapcms.org/docs/configure-decap-cms/

**Netlify**
Although I have previously used vercel, I wanted to learn something new for this. Also because Decap docs keep saying netlify so i was like why not. Anyway it seems so much easier to use than vercel (or maybe because im using a much less complicated framework other than next.js) but yea this is pretty easy to setup.
The only thing i had to do with netlify was setup an account, then there's already a button to go and deploy an app of your own from a repo that you already have on Github. pretty cool.
To make sure this scales and that I dont have to manage it in the future, I made the netlify account and deployed it with the acgc email.
There's one more thing that I setup with this that relates closely to the next one.

**OAuth**
So, the most confusing part for me, but now I think I understand it.
OAuth is basically what you need to authenticate those that can edit the website. Since the site is, well, public, you would need some kind of way to figure out how to shield access from other accounts. Thankfully Github has a feature for this where you can register an OAuth app and then provide this id to Netlify, which I had to setup using the documentation below. It was actually pretty straightforward maybe I was just dumb
Anyway I opted to use this instead of Decap Turbo because 1. idk what Decap Turbo can do (yet) and also I made the org email its own github account so thats pretty nice already. Since everyone in the org shares an email anyway, this should be a non problem. This will only be a problem if Ateneo decides to change email domain again for some stupid reason.
- https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app
- https://docs.netlify.com/manage/security/secure-access-to-sites/oauth-provider-tokens/

**Conclusion**
Overall very smooth deployment process im just dumb and stupid and have no idea about any of this like 1 hour ago. The site is now live, decap cms does its job, netlify was great in deployment, and github OAuth works and other github accounts cant access it