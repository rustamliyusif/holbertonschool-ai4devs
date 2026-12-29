#include <stdio.h>
#include <string.h>

/* Copy src into dest in reverse order. Return 0, or -1 if dest is too small. */
int reverse(const char *src, char *dest, size_t size)
{
	size_t len = strlen(src);
	size_t i;

	if (len >= size)
		return (-1);
	for (i = 0; i < len; i++)
		dest[i] = src[len - 1 - i];
	dest[len] = '\0';
	return (0);
}

/* Reverse the first argument, or "Holberton" when none is given. */
int main(int argc, char **argv)
{
	char out[32];
	const char *text = argc > 1 ? argv[1] : "Holberton";

	if (reverse(text, out, sizeof(out)) != 0)
	{
		fprintf(stderr, "Error: text is too long\n");
		return (1);
	}
	printf("Reversed: [%s]\n", out);
	return (0);
}
