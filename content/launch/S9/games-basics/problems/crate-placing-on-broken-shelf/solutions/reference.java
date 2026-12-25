import java.io.*;
import java.util.*;

public class Main {
    // Return the leftmost winning start slot (from 1), or -1.
    static int firstCrate(String shelf, int k) {
        int n = shelf.length(), begin = 0, longest = 0, count = 0;
        int[] starts = new int[n + 1];
        int[] lengths = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            if (i == n || shelf.charAt(i) == '#') {
                if (i > begin) {
                    starts[count] = begin;
                    lengths[count++] = i - begin;
                    longest = Math.max(longest, i - begin);
                }
                begin = i + 1;
            }
        }
        int[] g = new int[longest + 1];
        for (int length = k; length <= longest; length++) {
            boolean[] seen = new boolean[4 * n + 4];
            int rest = length - k;
            for (int p = 0; p <= rest / 2; p++) {
                seen[g[p] ^ g[rest - p]] = true;  // viz: split
            }
            while (seen[g[length]]) g[length]++;
        }
        int total = 0;
        for (int i = 0; i < count; i++) total ^= g[lengths[i]];
        for (int i = 0; i < count; i++)
            for (int p = 0; p + k <= lengths[i]; p++)
                if ((total ^ g[lengths[i]] ^ g[p] ^ g[lengths[i] - k - p]) == 0) return starts[i] + p + 1;
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int k = in.nextInt();
        System.out.println(firstCrate(in.next(), k));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
