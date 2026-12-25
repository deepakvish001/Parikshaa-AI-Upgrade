import java.io.*;
import java.util.*;

public class Main {
    static int upTo(int[] values, int size, int x) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (values[mid] <= x) low = mid + 1;
            else high = mid;
        }
        return low;
    }

    static int[] bestProgrammes(int[] s, int[] e) {
        int n = s.length;
        int[][] byEnd = new int[n][], byStart = new int[n][];
        for (int i = 0; i < n; i++) byEnd[i] = byStart[i] = new int[] {s[i], e[i]};
        Arrays.sort(byEnd, (a, b) -> Integer.compare(a[1], b[1]));
        Arrays.sort(byStart, (a, b) -> Integer.compare(b[0], a[0]));
        int[] ends = new int[n], starts = new int[n];
        int size = 0, taken = 0, last = -1, first = Integer.MAX_VALUE;
        for (int[] act : byEnd)
            if (act[0] >= last) {
                last = act[1];
                ends[size++] = last;
            }
        for (int[] act : byStart)
            if (act[1] <= first) {
                first = act[0];
                starts[taken++] = -first;
            }
        int[] holders = new int[size + 1];
        int some = 0, every = 0;
        for (int i = 0; i < n; i++) {
            int before = upTo(ends, size, s[i]);
            int after = upTo(starts, taken, -e[i]);
            if (before + 1 + after == size) {
                some++;
                holders[before + 1]++;  // viz: fits
            }
        }
        for (int x : holders)
            if (x == 1) every++;
        return new int[] {size, some, every};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        int[] answer = bestProgrammes(s, e);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
