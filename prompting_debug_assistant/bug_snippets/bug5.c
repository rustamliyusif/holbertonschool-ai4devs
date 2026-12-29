#include <stdio.h>
#include <string.h>

/* Copy src into dest in reverse order. */
void reverse(const char *src, char *dest)
{
	int len = strlen(src);
	int i;

	for (i = 0; i <= len; i++)
		dest[i] = src[len - i];
	dest[len] = '\0';
}

int main(void)
{
	char out[32];

	reverse("Holberton", out);
	printf("Reversed: [%s]\n", out);
	return (0);
}
