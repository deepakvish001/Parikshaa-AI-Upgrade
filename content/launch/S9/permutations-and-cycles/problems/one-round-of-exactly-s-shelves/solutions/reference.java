import java.io.*;
import java.util.*;

public class Main {
    // p[i] is the tag of shelf i, 1-indexed. Return the fewest swaps.
    static int fewestSwaps(int n, int s, int[] p) {
        boolean[] seen = new boolean[n + 1];
        int[] copies = new int[n + 1];
        for (int start = 1; start <= n; start++) {
            if (seen[start]) continue;
            int length = 0;
            for (int at = start; !seen[at]; at = p[at]) {
                seen[at] = true;
                length++;  // viz: walk
            }
            copies[length]++;
        }
        int total = 0, m = 0;
        for (int length = n; length >= 1; length--)
            for (int c = 0; c < copies[length] && total < s; c++) {
                total += length;
                m++;
            }
        int[] least = new int[s + 1];
        java.util.Arrays.fill(least, n + 1);
        least[0] = 0;
        for (int length = 1; length <= s; length++) {
            int left = copies[length];
            for (int pack = 1; left > 0; pack *= 2) {
                int take = Math.min(pack, left);
                left -= take;
                long weight = (long) take * length;
                for (int v = s; v >= weight; v--) {
                    int other = least[v - (int) weight] + take;
                    if (other < least[v]) least[v] = other;
                }
            }
        }
        return least[s] <= m ? m - 1 : m;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), s = in.nextInt();
        int[] p = new int[n + 1];
        for (int i = 1; i <= n; i++) p[i] = in.nextInt();
        System.out.println(fewestSwaps(n, s, p));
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
